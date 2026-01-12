import Image from "next/image"
import Link from "next/link"
import { Sparkles, Droplets, Leaf } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Drink } from "@/lib/types"

interface DrinkCardProps {
  drink: Drink
  showCafe?: boolean
}

export function DrinkCard({ drink, showCafe = false }: DrinkCardProps) {
  const intensityLabel = ["Light", "Mild", "Medium", "Strong", "Intense"][drink.matcha_intensity - 1]
  const sweetnessLabel = ["None", "Low", "Medium", "Sweet", "Very Sweet"][drink.sweetness_level - 1]

  return (
    <Link href={`/drinks/${drink.id}`}>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/30 bg-card">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={drink.image_url || "/placeholder.svg?height=300&width=300&query=matcha drink green tea latte"}
            alt={drink.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {drink.is_signature && (
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
              <Sparkles className="h-3 w-3 mr-1" />
              Signature
            </Badge>
          )}
          {drink.is_seasonal && (
            <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">Seasonal</Badge>
          )}
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-base leading-tight text-card-foreground group-hover:text-primary transition-colors">
              {drink.name}
            </h3>
            {drink.price && <span className="text-primary font-semibold shrink-0">${drink.price.toFixed(2)}</span>}
          </div>
          {showCafe && drink.cafe && <p className="text-xs text-muted-foreground mb-2">at {drink.cafe.name}</p>}
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{drink.description}</p>
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1 text-primary">
              <Leaf className="h-3.5 w-3.5" />
              <span>{intensityLabel}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Droplets className="h-3.5 w-3.5" />
              <span>{sweetnessLabel}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
