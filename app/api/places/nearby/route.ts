import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const latitude = searchParams.get("lat")
  const longitude = searchParams.get("lng")
  const radius = searchParams.get("radius") || "5000" // Default 5km radius
  const keyword = searchParams.get("keyword") || "matcha cafe"

  if (!latitude || !longitude) {
    return NextResponse.json({ error: "Latitude and longitude are required" }, { status: 400 })
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: "Google Maps API key not configured" }, { status: 500 })
  }

  try {
    // Use Google Places Nearby Search API
    const url = new URL("https://maps.googleapis.com/maps/api/place/nearbysearch/json")
    url.searchParams.set("location", `${latitude},${longitude}`)
    url.searchParams.set("radius", radius)
    url.searchParams.set("keyword", keyword)
    url.searchParams.set("type", "cafe")
    url.searchParams.set("key", apiKey)

    const response = await fetch(url.toString())
    const data = await response.json()

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      console.error("Google Places API error:", data.status, data.error_message)
      return NextResponse.json({ error: data.error_message || "Failed to fetch places" }, { status: 500 })
    }

    // Transform the data to match our Cafe type
    const cafes = (data.results || []).map((place: any) => ({
      id: place.place_id,
      name: place.name,
      description: place.vicinity,
      address: place.vicinity,
      city: extractCity(place.vicinity),
      latitude: place.geometry.location.lat,
      longitude: place.geometry.location.lng,
      phone: null,
      website: null,
      image_url: place.photos?.[0]
        ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${place.photos[0].photo_reference}&key=${apiKey}`
        : null,
      rating: place.rating || 0,
      review_count: place.user_ratings_total || 0,
      price_level: place.price_level || 2,
      opening_hours: place.opening_hours?.open_now !== undefined ? { open_now: place.opening_hours.open_now } : null,
      tags: place.types?.filter((t: string) => ["cafe", "restaurant", "food", "bakery"].includes(t)) || [],
      is_google_place: true,
    }))

    return NextResponse.json({ cafes, status: data.status })
  } catch (error) {
    console.error("Error fetching nearby places:", error)
    return NextResponse.json({ error: "Failed to fetch nearby places" }, { status: 500 })
  }
}

function extractCity(vicinity: string): string {
  // Extract city from address (usually the last part)
  const parts = vicinity?.split(",") || []
  return parts[parts.length - 1]?.trim() || "Unknown"
}
