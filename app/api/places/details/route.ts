import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const placeId = searchParams.get("placeId")

  if (!placeId) {
    return NextResponse.json({ error: "Place ID is required" }, { status: 400 })
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: "Google Maps API key not configured" }, { status: 500 })
  }

  try {
    const url = new URL("https://maps.googleapis.com/maps/api/place/details/json")
    url.searchParams.set("place_id", placeId)
    url.searchParams.set(
      "fields",
      "name,formatted_address,formatted_phone_number,website,geometry,rating,user_ratings_total,price_level,opening_hours,photos,reviews,types",
    )
    url.searchParams.set("key", apiKey)

    const response = await fetch(url.toString())
    const data = await response.json()

    if (data.status !== "OK") {
      return NextResponse.json({ error: data.error_message || "Failed to fetch place details" }, { status: 500 })
    }

    const place = data.result

    const cafe = {
      id: placeId,
      name: place.name,
      description: null,
      address: place.formatted_address,
      city: extractCity(place.formatted_address),
      latitude: place.geometry.location.lat,
      longitude: place.geometry.location.lng,
      phone: place.formatted_phone_number || null,
      website: place.website || null,
      image_url: place.photos?.[0]
        ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photoreference=${place.photos[0].photo_reference}&key=${apiKey}`
        : null,
      rating: place.rating || 0,
      review_count: place.user_ratings_total || 0,
      price_level: place.price_level || 2,
      opening_hours: place.opening_hours
        ? {
            weekday_text: place.opening_hours.weekday_text,
            open_now: place.opening_hours.open_now,
          }
        : null,
      tags: place.types?.filter((t: string) => ["cafe", "restaurant", "food", "bakery"].includes(t)) || [],
      photos:
        place.photos?.slice(0, 5).map((photo: any) => ({
          url: `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photoreference=${photo.photo_reference}&key=${apiKey}`,
          attribution: photo.html_attributions?.[0] || null,
        })) || [],
      reviews:
        place.reviews?.slice(0, 5).map((review: any) => ({
          author: review.author_name,
          rating: review.rating,
          text: review.text,
          time: review.relative_time_description,
        })) || [],
      is_google_place: true,
    }

    return NextResponse.json({ cafe })
  } catch (error) {
    console.error("Error fetching place details:", error)
    return NextResponse.json({ error: "Failed to fetch place details" }, { status: 500 })
  }
}

function extractCity(address: string): string {
  const parts = address?.split(",") || []
  // City is usually the second to last part (before state/zip)
  return parts.length >= 2 ? parts[parts.length - 2]?.trim() : "Unknown"
}
