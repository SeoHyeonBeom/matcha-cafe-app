"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import useSWR from "swr"
import { Leaf, Droplets, Sparkles } from "lucide-react"
import { SearchBar } from "@/components/search-bar"
import { DrinkCard } from "@/components/drink-card"
import { DrinkFilters } from "@/components/drink-filters"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { createClient } from "@/lib/supabase/client"
import type { Drink, DrinkFilter, Cafe } from "@/lib/types"

const fetcher = async (key: string) => {
  const [, query, filters] = key.split("|")
  const parsedFilters: DrinkFilter = filters ? JSON.parse(filters) : {}

  const supabase = createClient()

  let queryBuilder = supabase.from("drinks").select(`
    *,
    cafe:cafes (id, name, address, city)
  `)

  // Apply text search
  if (query) {
    queryBuilder = queryBuilder.or(`name.ilike.%${query}%,description.ilike.%${query}%`)
  }

  // Apply matcha intensity filter
  if (parsedFilters.matchaIntensity && parsedFilters.matchaIntensity.length > 0) {
    queryBuilder = queryBuilder.in("matcha_intensity", parsedFilters.matchaIntensity)
  }

  // Apply sweetness level filter
  if (parsedFilters.sweetnessLevel && parsedFilters.sweetnessLevel.length > 0) {
    queryBuilder = queryBuilder.in("sweetness_level", parsedFilters.sweetnessLevel)
  }

  // Apply max price filter
  if (parsedFilters.priceMax) {
    queryBuilder = queryBuilder.lte("price", parsedFilters.priceMax)
  }

  const { data, error } = await queryBuilder.order("is_signature", { ascending: false })

  if (error) throw error

  // Transform data with cafe relationship
  let drinks: Drink[] =
    data?.map((drink) => ({
      ...drink,
      cafe: drink.cafe as unknown as Cafe,
    })) || []

  // If filtering by ingredients, we need to fetch drink_ingredients
  if (parsedFilters.ingredients && parsedFilters.ingredients.length > 0) {
    const drinkIds = drinks.map((d) => d.id)

    const { data: drinkIngredients } = await supabase
      .from("drink_ingredients")
      .select("drink_id, ingredient_id")
      .in("drink_id", drinkIds)

    // Filter drinks that have at least one of the selected ingredients
    drinks = drinks.filter((drink) => {
      const drinkIngredientIds = drinkIngredients
        ?.filter((di) => di.drink_id === drink.id)
        .map((di) => di.ingredient_id)
      return parsedFilters.ingredients!.some((id) => drinkIngredientIds?.includes(id))
    })
  }

  // Filter by vegan/dairy-free (need to check ingredients)
  if (parsedFilters.isVegan || parsedFilters.isDairyFree) {
    const { data: allIngredients } = await supabase.from("ingredients").select("id, is_vegan, is_dairy_free")

    const drinkIds = drinks.map((d) => d.id)
    const { data: drinkIngredients } = await supabase
      .from("drink_ingredients")
      .select("drink_id, ingredient_id")
      .in("drink_id", drinkIds)

    drinks = drinks.filter((drink) => {
      const drinkIngredientIds = drinkIngredients
        ?.filter((di) => di.drink_id === drink.id)
        .map((di) => di.ingredient_id)

      if (!drinkIngredientIds || drinkIngredientIds.length === 0) return true

      const drinkIngredientDetails = allIngredients?.filter((i) => drinkIngredientIds.includes(i.id))

      if (parsedFilters.isVegan) {
        const isVegan = drinkIngredientDetails?.every((i) => i.is_vegan)
        if (!isVegan) return false
      }

      if (parsedFilters.isDairyFree) {
        const isDairyFree = drinkIngredientDetails?.every((i) => i.is_dairy_free)
        if (!isDairyFree) return false
      }

      return true
    })
  }

  return drinks
}

const intensityLabels = ["", "Light", "Mild", "Medium", "Strong", "Intense"]
const sweetnessLabels = ["", "None", "Low", "Medium", "Sweet", "Very Sweet"]

export function DrinksPageContent() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""

  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [filters, setFilters] = useState<DrinkFilter>({})
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const { data: drinks, isLoading } = useSWR(`drinks|${searchQuery}|${JSON.stringify(filters)}`, fetcher, {
    revalidateOnFocus: false,
  })

  const activeFilterCount = [
    filters.matchaIntensity?.length || 0,
    filters.sweetnessLevel?.length || 0,
    filters.ingredients?.length || 0,
    filters.isVegan ? 1 : 0,
    filters.isDairyFree ? 1 : 0,
    filters.priceMax ? 1 : 0,
  ].reduce((a, b) => a + b, 0)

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
                placeholder="Search matcha drinks..."
              />
            </div>

            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="w-fit">
                {activeFilterCount} filter{activeFilterCount > 1 ? "s" : ""} active
              </Badge>
            )}
          </div>

          {/* Active filters display */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-3 text-sm">
              {filters.matchaIntensity?.map((level) => (
                <Badge key={`intensity-${level}`} variant="outline" className="gap-1">
                  <Leaf className="h-3 w-3" />
                  {intensityLabels[level]}
                </Badge>
              ))}
              {filters.sweetnessLevel?.map((level) => (
                <Badge key={`sweetness-${level}`} variant="outline" className="gap-1">
                  <Droplets className="h-3 w-3" />
                  {sweetnessLabels[level]}
                </Badge>
              ))}
              {filters.isVegan && (
                <Badge variant="outline" className="gap-1">
                  <Sparkles className="h-3 w-3" />
                  Vegan
                </Badge>
              )}
              {filters.isDairyFree && (
                <Badge variant="outline" className="gap-1">
                  Dairy Free
                </Badge>
              )}
              {filters.priceMax && <Badge variant="outline">Max ${filters.priceMax}</Badge>}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {searchQuery ? `Results for "${searchQuery}"` : "Browse Matcha Drinks"}
            </h1>
            <p className="text-muted-foreground mt-1">Discover drinks tailored to your taste preferences</p>
          </div>
          <span className="text-sm text-muted-foreground">{drinks?.length || 0} drinks found</span>
        </div>

        {/* Quick Filters */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={filters.matchaIntensity?.includes(5) ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => {
                const current = filters.matchaIntensity || []
                setFilters({
                  ...filters,
                  matchaIntensity: current.includes(5) ? current.filter((i) => i !== 5) : [...current, 5],
                })
              }}
            >
              <Leaf className="h-3 w-3 mr-1" />
              Intense Matcha
            </Badge>
            <Badge
              variant={filters.sweetnessLevel?.includes(1) ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => {
                const current = filters.sweetnessLevel || []
                setFilters({
                  ...filters,
                  sweetnessLevel: current.includes(1) ? current.filter((i) => i !== 1) : [...current, 1],
                })
              }}
            >
              <Droplets className="h-3 w-3 mr-1" />
              Unsweetened
            </Badge>
            <Badge
              variant={filters.isVegan ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setFilters({ ...filters, isVegan: !filters.isVegan || undefined })}
            >
              Vegan
            </Badge>
            <Badge
              variant={filters.isDairyFree ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setFilters({ ...filters, isDairyFree: !filters.isDairyFree || undefined })}
            >
              Dairy Free
            </Badge>
          </div>
        </div>

        {/* Results Grid */}
        {isLoading ? (
          <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : drinks && drinks.length > 0 ? (
          <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {drinks.map((drink) => (
              <DrinkCard key={drink.id} drink={drink} showCafe />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Leaf className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No drinks found matching your criteria.</p>
            <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>

      <DrinkFilters
        isOpen={isFiltersOpen}
        onClose={() => setIsFiltersOpen(false)}
        filters={filters}
        onFiltersChange={setFilters}
      />
    </>
  )
}
