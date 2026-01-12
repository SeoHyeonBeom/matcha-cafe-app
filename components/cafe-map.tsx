"use client"

import { useEffect, useRef, useState } from "react"
import { Loader } from "@googlemaps/js-api-loader"
import { MapPin, Navigation, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Cafe, Location } from "@/lib/types"

interface CafeMapProps {
  cafes: Cafe[]
  selectedCafe?: Cafe | null
  onCafeSelect?: (cafe: Cafe) => void
  userLocation?: Location | null
  className?: string
}

export function CafeMap({ cafes, selectedCafe, onCafeSelect, userLocation, className }: CafeMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<any | null>(null)
  const [markers, setMarkers] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Initialize map
  useEffect(() => {
    const initMap = async () => {
      try {
        // Fetch API key from server
        const response = await fetch("/api/maps-config")
        const { apiKey } = await response.json()

        if (!apiKey) {
          setError("Google Maps API key not configured")
          setIsLoading(false)
          return
        }

        const loader = new Loader({
          apiKey,
          version: "weekly",
          libraries: ["places", "marker"],
        })

        await loader.load()

        if (!mapRef.current) return

        const defaultCenter =
          userLocation ||
          (cafes.length > 0
            ? { lat: Number(cafes[0].latitude), lng: Number(cafes[0].longitude) }
            : { lat: 37.7749, lng: -122.4194 })

        const mapInstance = new window.google.maps.Map(mapRef.current, {
          center: {
            lat: defaultCenter.latitude || (defaultCenter as { lat: number; lng: number }).lat,
            lng: defaultCenter.longitude || (defaultCenter as { lat: number; lng: number }).lng,
          },
          zoom: 13,
          mapId: "matcha-lover-map",
          disableDefaultUI: false,
          zoomControl: true,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        })

        setMap(mapInstance)
        setIsLoading(false)
      } catch (err) {
        console.error("Error loading Google Maps:", err)
        setError("Failed to load map")
        setIsLoading(false)
      }
    }

    initMap()
  }, [userLocation, cafes])

  // Add markers when map is ready
  useEffect(() => {
    if (!map || cafes.length === 0) return

    // Clear existing markers
    markers.forEach((marker) => (marker.map = null))

    const newMarkers: any[] = []

    cafes.forEach((cafe) => {
      const markerContent = document.createElement("div")
      markerContent.className = `flex items-center justify-center w-10 h-10 rounded-full shadow-lg transition-transform ${
        selectedCafe?.id === cafe.id ? "bg-primary scale-125" : "bg-card border-2 border-primary hover:scale-110"
      }`
      markerContent.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${selectedCafe?.id === cafe.id ? "white" : "currentColor"}" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" class="text-primary">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
        </svg>
      `

      const marker = new window.google.maps.marker.AdvancedMarkerElement({
        map,
        position: { lat: Number(cafe.latitude), lng: Number(cafe.longitude) },
        title: cafe.name,
        content: markerContent,
      })

      marker.addListener("click", () => {
        onCafeSelect?.(cafe)
      })

      newMarkers.push(marker)
    })

    setMarkers(newMarkers)

    // Fit bounds to show all markers
    if (newMarkers.length > 1) {
      const bounds = new window.google.maps.LatLngBounds()
      cafes.forEach((cafe) => {
        bounds.extend({ lat: Number(cafe.latitude), lng: Number(cafe.longitude) })
      })
      map.fitBounds(bounds, { padding: 50 })
    }
  }, [map, cafes, selectedCafe, onCafeSelect, markers])

  // Pan to selected cafe
  useEffect(() => {
    if (map && selectedCafe) {
      map.panTo({ lat: Number(selectedCafe.latitude), lng: Number(selectedCafe.longitude) })
      map.setZoom(15)
    }
  }, [map, selectedCafe])

  const openInGoogleMaps = (cafe: Cafe) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${cafe.latitude},${cafe.longitude}&destination_place_id=${encodeURIComponent(cafe.name)}`
    window.open(url, "_blank")
  }

  if (error) {
    return (
      <Card className={`${className} flex items-center justify-center`}>
        <CardContent className="text-center py-12">
          <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">{error}</p>
          <p className="text-sm text-muted-foreground mt-2">Add GOOGLE_MAPS_API_KEY to enable maps</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className={`relative ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-secondary/50 z-10 rounded-lg">
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <span>Loading map...</span>
          </div>
        </div>
      )}
      <div ref={mapRef} className="w-full h-full rounded-lg" />

      {selectedCafe && (
        <Card className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-20 shadow-xl">
          <CardContent className="p-4">
            <h3 className="font-semibold text-card-foreground mb-1">{selectedCafe.name}</h3>
            <p className="text-sm text-muted-foreground mb-3">{selectedCafe.address}</p>
            <Button size="sm" className="w-full gap-2" onClick={() => openInGoogleMaps(selectedCafe)}>
              <Navigation className="h-4 w-4" />
              Get Directions
              <ExternalLink className="h-3 w-3" />
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
