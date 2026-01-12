"use client"

import { useState, useEffect, useCallback } from "react"
import { useSearchParams } from "next/navigation"
import useSWR from "swr"
import { Map, List, Locate, Globe, Database } from "lucide-react"
import { SearchBar } from "@/components/search-bar"
import { CafeMap } from "@/components/cafe-map"
import { CafeList } from "@/components/cafe-list"
import { CafeFilters } from "@/components/cafe-filters"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createClient } from "@/lib/supabase/client"
import type { Cafe, CafeFilter, Location } from "@/lib/types"

const googlePlacesFetcher = async (key: string) => {
  const [, query, lat, lng] = key.split("|")

  let url: string
  if (query) {
    // Text search with query
    url = `/api/places/search?query=${encodeURIComponent(query + " matcha")}`
    if (lat && lng) {
      url += `&lat=${lat}&lng=${lng}`
    }
  } else if (lat && lng) {
    // Nearby search based on location
    url = `/api/places/nearby?lat=${lat}&lng=${lng}&keyword=matcha cafe&radius=10000`
  } else {
    // Default search for matcha cafes
    url = `/api/places/search?query=matcha cafe`
  }

  const response = await fetch(url)
  const data = await response.json()

  if (data.error) throw new Error(data.error)
  return data.cafes || []
}

const supabaseFetcher = async (key: string) => {
  const [, query, filters] = key.split("|")
  const parsedFilters: CafeFilter = filters ? JSON.parse(filters) : {}

  const supabase = createClient()

  let queryBuilder = supabase.from("cafes").select(`
    *,
    cafe_tags (tag)
  `)

  if (query) {
    queryBuilder = queryBuilder.or(`name.ilike.%${query}%,description.ilike.%${query}%,city.ilike.%${query}%`)
  }

  if (parsedFilters.priceLevel && parsedFilters.priceLevel.length > 0) {
    queryBuilder = queryBuilder.in("price_level", parsedFilters.priceLevel)
  }

  if (parsedFilters.minRating) {
    queryBuilder = queryBuilder.gte("rating", parsedFilters.minRating)
  }

  if (parsedFilters.sortBy === "rating") {
    queryBuilder = queryBuilder.order("rating", { ascending: false })
  } else if (parsedFilters.sortBy === "review_count") {
    queryBuilder = queryBuilder.order("review_count", { ascending: false })
  } else {
    queryBuilder = queryBuilder.order("rating", { ascending: false })
  }

  const { data, error } = await queryBuilder

  if (error) throw error

  let cafes: Cafe[] =
    data?.map((cafe) => ({
      ...cafe,
      tags: cafe.cafe_tags?.map((t: { tag: string }) => t.tag) || [],
    })) || []

  if (parsedFilters.tags && parsedFilters.tags.length > 0) {
    cafes = cafes.filter((cafe) => parsedFilters.tags!.some((tag) => cafe.tags?.includes(tag)))
  }

  return cafes
}

export function CafesPageContent() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""

  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [filters, setFilters] = useState<CafeFilter>({})
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [selectedCafe, setSelectedCafe] = useState<Cafe | null>(null)
  const [viewMode, setViewMode] = useState<"list" | "map">("list")
  const [userLocation, setUserLocation] = useState<Location | null>(null)
  const [dataSource, setDataSource] = useState<"google" | "saved">("google")

  const { data: googleCafes, isLoading: isGoogleLoading } = useSWR(
    dataSource === "google"
      ? `google|${searchQuery}|${userLocation?.latitude || ""}|${userLocation?.longitude || ""}`
      : null,
    googlePlacesFetcher,
    { revalidateOnFocus: false },
  )

  const { data: savedCafes, isLoading: isSavedLoading } = useSWR(
    dataSource === "saved" ? `supabase|${searchQuery}|${JSON.stringify(filters)}` : null,
    supabaseFetcher,
    { revalidateOnFocus: false },
  )

  const cafes = dataSource === "google" ? googleCafes : savedCafes
  const isLoading = dataSource === "google" ? isGoogleLoading : isSavedLoading

  const getUserLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          })
        },
        (error) => {
          console.error("Error getting location:", error)
        },
      )
    }
  }, [])

  useEffect(() => {
    getUserLocation()
  }, [getUserLocation])

  return (
    <>
      {/* Search Header */}
      <div className="border-b bg-background sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onFilterClick={() => setIsFiltersOpen(true)}
                placeholder={dataSource === "google" ? "Search matcha cafes near you..." : "Search saved cafes..."}
              />
            </div>

            <div className="flex items-center gap-2">
              <Tabs value={dataSource} onValueChange={(v) => setDataSource(v as "google" | "saved")}>
                <TabsList>
                  <TabsTrigger value="google" className="gap-2">
                    <Globe className="h-4 w-4" />
                    <span className="hidden sm:inline">Discover</span>
                  </TabsTrigger>
                  <TabsTrigger value="saved" className="gap-2">
                    <Database className="h-4 w-4" />
                    <span className="hidden sm:inline">Saved</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <Button variant="outline" size="icon" onClick={getUserLocation} title="Use my location">
                <Locate className="h-4 w-4" />
              </Button>

              <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "list" | "map")}>
                <TabsList>
                  <TabsTrigger value="list" className="gap-2">
                    <List className="h-4 w-4" />
                    <span className="hidden sm:inline">List</span>
                  </TabsTrigger>
                  <TabsTrigger value="map" className="gap-2">
                    <Map className="h-4 w-4" />
                    <span className="hidden sm:inline">Map</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>

          {dataSource === "google" && userLocation && (
            <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
              <Locate className="h-3 w-3" />
              <span>Searching near your location</span>
            </div>
          )}

          {/* Active filters display - only for saved cafes */}
          {dataSource === "saved" && (filters.tags?.length || filters.priceLevel?.length || filters.minRating) && (
            <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
              <span>Filters:</span>
              {filters.tags?.map((tag) => (
                <span key={tag} className="px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs">
                  {tag.replace(/_/g, " ")}
                </span>
              ))}
              {filters.priceLevel?.map((level) => (
                <span key={level} className="px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs">
                  {"$".repeat(level)}
                </span>
              ))}
              {filters.minRating && (
                <span className="px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs">
                  {filters.minRating}+ stars
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">
            {dataSource === "google"
              ? searchQuery
                ? `Matcha cafes for "${searchQuery}"`
                : "Matcha Cafes Near You"
              : searchQuery
                ? `Results for "${searchQuery}"`
                : "Saved Cafes"}
          </h1>
          <span className="text-sm text-muted-foreground">{cafes?.length || 0} cafes found</span>
        </div>

        {viewMode === "list" ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <CafeList
              cafes={cafes || []}
              isLoading={isLoading}
              onCafeHover={setSelectedCafe}
              selectedCafe={selectedCafe}
            />
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr,400px]">
            <CafeMap
              cafes={cafes || []}
              selectedCafe={selectedCafe}
              onCafeSelect={setSelectedCafe}
              userLocation={userLocation}
              className="h-[calc(100vh-250px)] min-h-[400px]"
            />
            <div className="hidden lg:block overflow-y-auto h-[calc(100vh-250px)]">
              <CafeList
                cafes={cafes || []}
                isLoading={isLoading}
                onCafeHover={setSelectedCafe}
                selectedCafe={selectedCafe}
              />
            </div>
          </div>
        )}
      </div>

      <CafeFilters
        isOpen={isFiltersOpen}
        onClose={() => setIsFiltersOpen(false)}
        filters={filters}
        onFiltersChange={setFilters}
      />
    </>
  )
}
