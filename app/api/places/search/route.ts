import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get("query") || "matcha cafe"
  const latitude = searchParams.get("lat")
  const longitude = searchParams.get("lng")

  const apiKey = process.env.GOOGLE_MAPS_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: "Google Maps API key not configured" }, { status: 500 })
  }

  try {
    const url = new URL("https://maps.googleapis.com/maps/api/place/textsearch/json")
    url.searchParams.set("query", query)
    url.searchParams.set("type", "cafe")
    url.searchParams.set("key", apiKey)

    // Add location bias if coordinates provided
    if (latitude && longitude) {
      url.searchParams.set("location", `${latitude},${longitude}`)
      url.searchParams.set("radius", "50000") // 50km bias
    }

    const response = await fetch(url.toString())
    const data = await response.json()

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      return NextResponse.json({ error: data.error_message || "Failed to search places" }, { status: 500 })
    }

    const cafes = (data.results || []).map((place: any) => ({
      id: place.place_id,
      name: place.name,
      description: place.formatted_address,
      address: place.formatted_address,
      city: extractCity(place.formatted_address),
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
      tags: [],
      is_google_place: true,
    }))

    return NextResponse.json({ cafes, status: data.status })
  } catch (error) {
    console.error("Error searching places:", error)
    return NextResponse.json({ error: "Failed to search places" }, { status: 500 })
  }
}

function extractCity(address: string): string {
  const parts = address?.split(",") || []
  return parts.length >= 2 ? parts[parts.length - 2]?.trim() : "Unknown"
}
