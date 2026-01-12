import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Star, MapPin, Phone, Globe, Clock, ChevronLeft, Navigation, MessageSquare } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DrinkCard } from "@/components/drink-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Cafe, Drink } from "@/lib/types"

interface CafeDetailPageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ source?: string }>
}

async function fetchGooglePlaceCafe(placeId: string): Promise<Cafe | null> {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY
    if (!apiKey) return null

    const url = new URL("https://maps.googleapis.com/maps/api/place/details/json")
    url.searchParams.set("place_id", placeId)
    url.searchParams.set(
      "fields",
      "name,formatted_address,formatted_phone_number,website,geometry,rating,user_ratings_total,price_level,opening_hours,photos,reviews,types",
    )
    url.searchParams.set("key", apiKey)

    const response = await fetch(url.toString(), { next: { revalidate: 3600 } })
    const data = await response.json()

    if (data.status !== "OK") return null

    const place = data.result

    return {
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
        ? { weekday_text: place.opening_hours.weekday_text, open_now: place.opening_hours.open_now }
        : null,
      tags: place.types?.filter((t: string) => ["cafe", "restaurant", "food", "bakery"].includes(t)) || [],
      photos:
        place.photos?.slice(0, 5).map((photo: any) => ({
          url: `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photoreference=${photo.photo_reference}&key=${apiKey}`,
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
  } catch (error) {
    console.error("Error fetching Google Place:", error)
    return null
  }
}

function extractCity(address: string): string {
  const parts = address?.split(",") || []
  return parts.length >= 2 ? parts[parts.length - 2]?.trim() : "Unknown"
}

export default async function CafeDetailPage({ params, searchParams }: CafeDetailPageProps) {
  const { id } = await params
  const { source } = await searchParams

  let cafe: Cafe | null = null

  if (source === "google") {
    cafe = await fetchGooglePlaceCafe(id)
  } else {
    const supabase = await createClient()
    const { data: cafeData } = await supabase
      .from("cafes")
      .select(`
        *,
        cafe_tags (tag),
        drinks (*)
      `)
      .eq("id", id)
      .single()

    if (cafeData) {
      cafe = {
        ...cafeData,
        tags: cafeData.cafe_tags?.map((t: { tag: string }) => t.tag) || [],
        drinks: cafeData.drinks || [],
      }
    }
  }

  if (!cafe) {
    notFound()
  }

  const priceIndicator = "$".repeat(cafe.price_level || 2)

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${cafe.latitude},${cafe.longitude}`

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Image */}
        <div className="relative h-64 md:h-96 w-full">
          <Image
            src={cafe.image_url || "/placeholder.svg?height=400&width=800&query=matcha cafe interior"}
            alt={cafe.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <div className="absolute top-4 left-4">
            <Link href="/cafes">
              <Button variant="secondary" size="sm" className="gap-2">
                <ChevronLeft className="h-4 w-4" />
                Back to Cafes
              </Button>
            </Link>
          </div>
          {cafe.is_google_place && (
            <div className="absolute top-4 right-4">
              <Badge variant="secondary" className="gap-1">
                <Globe className="h-3 w-3" />
                From Google Places
              </Badge>
            </div>
          )}
        </div>

        <div className="container mx-auto px-4 -mt-20 relative z-10 pb-12">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Cafe Info */}
              <Card className="bg-card">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h1 className="text-3xl font-bold text-card-foreground mb-2">{cafe.name}</h1>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-5 w-5 fill-accent text-accent" />
                          <span className="font-semibold">{cafe.rating?.toFixed(1) || "N/A"}</span>
                          <span className="text-muted-foreground">({cafe.review_count} reviews)</span>
                        </div>
                        <span className="text-primary font-medium">{priceIndicator}</span>
                      </div>
                    </div>
                    <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                      <Button className="gap-2">
                        <Navigation className="h-4 w-4" />
                        Get Directions
                      </Button>
                    </a>
                  </div>

                  {cafe.description && <p className="text-muted-foreground mb-4">{cafe.description}</p>}

                  {cafe.tags && cafe.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {cafe.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag.replace(/_/g, " ")}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {cafe.reviews && cafe.reviews.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
                    <MessageSquare className="h-6 w-6" />
                    Reviews
                  </h2>
                  <div className="space-y-4">
                    {cafe.reviews.map((review, index) => (
                      <Card key={index} className="bg-card">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-card-foreground">{review.author}</span>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-accent text-accent" />
                              <span className="text-sm">{review.rating}</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{review.text}</p>
                          <span className="text-xs text-muted-foreground">{review.time}</span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Menu / Drinks - only for saved cafes */}
              {cafe.drinks && cafe.drinks.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-foreground">Menu</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {cafe.drinks.map((drink: Drink) => (
                      <DrinkCard key={drink.id} drink={drink} />
                    ))}
                  </div>
                </div>
              )}

              {cafe.photos && cafe.photos.length > 1 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-foreground">Photos</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {cafe.photos.slice(1).map((photo, index) => (
                      <div key={index} className="relative aspect-square rounded-lg overflow-hidden">
                        <Image
                          src={photo.url || "/placeholder.svg"}
                          alt={`${cafe.name} photo ${index + 2}`}
                          fill
                          className="object-cover hover:scale-105 transition-transform"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Info */}
              <Card className="bg-card">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg text-card-foreground">Contact & Location</h3>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-card-foreground">{cafe.address}</p>
                        <p className="text-sm text-muted-foreground">{cafe.city}</p>
                      </div>
                    </div>

                    {cafe.phone && (
                      <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-primary shrink-0" />
                        <a href={`tel:${cafe.phone}`} className="text-sm text-card-foreground hover:text-primary">
                          {cafe.phone}
                        </a>
                      </div>
                    )}

                    {cafe.website && (
                      <div className="flex items-center gap-3">
                        <Globe className="h-5 w-5 text-primary shrink-0" />
                        <a
                          href={cafe.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-card-foreground hover:text-primary truncate"
                        >
                          Visit Website
                        </a>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Hours */}
              {cafe.opening_hours && (
                <Card className="bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Clock className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold text-lg text-card-foreground">Hours</h3>
                    </div>
                    {cafe.opening_hours.weekday_text ? (
                      <div className="space-y-2 text-sm">
                        {(cafe.opening_hours.weekday_text as string[]).map((text: string, index: number) => (
                          <p key={index} className="text-muted-foreground">
                            {text}
                          </p>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-2 text-sm">
                        {Object.entries(cafe.opening_hours).map(([day, hours]) => (
                          <div key={day} className="flex justify-between">
                            <span className="text-muted-foreground capitalize">{day}</span>
                            <span className="text-card-foreground">{hours as string}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
