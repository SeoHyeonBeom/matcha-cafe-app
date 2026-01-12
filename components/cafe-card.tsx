import Image from "next/image"
import Link from "next/link"
import { Star, MapPin, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Cafe } from "@/lib/types"

interface CafeCardProps {
  cafe: Cafe
}

export function CafeCard({ cafe }: CafeCardProps) {
  const priceIndicator = "$".repeat(cafe.price_level || 2)

  const href = cafe.is_google_place ? `/cafes/${cafe.id}?source=google` : `/cafes/${cafe.id}`

  return (
    <Link href={href}>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/30 bg-card">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={cafe.image_url || "/placeholder.svg?height=400&width=600&query=matcha cafe interior"}
            alt={cafe.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
            {cafe.is_google_place && (
              <Badge variant="secondary" className="bg-background/90 text-foreground text-xs gap-1">
                <Globe className="h-3 w-3" />
                Discovered
              </Badge>
            )}
            {cafe.tags &&
              cafe.tags.slice(0, cafe.is_google_place ? 1 : 2).map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-background/90 text-foreground text-xs">
                  {tag.replace(/_/g, " ")}
                </Badge>
              ))}
          </div>
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-lg leading-tight text-card-foreground group-hover:text-primary transition-colors">
              {cafe.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="text-sm font-medium text-card-foreground">{cafe.rating?.toFixed(1) || "N/A"}</span>
              {cafe.review_count > 0 && <span className="text-xs text-muted-foreground">({cafe.review_count})</span>}
            </div>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{cafe.description || cafe.address}</p>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              <span className="truncate max-w-[150px]">{cafe.city || cafe.address}</span>
            </div>
            <span className="text-primary font-medium">{priceIndicator}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
