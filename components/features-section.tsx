import { MapPin, Filter, Leaf, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: MapPin,
    title: "Location-Based Discovery",
    description: "Find matcha cafes near you with integrated map navigation and directions.",
  },
  {
    icon: Filter,
    title: "Smart Filtering",
    description: "Filter drinks by ingredients, sweetness level, and dietary preferences.",
  },
  {
    icon: Leaf,
    title: "Matcha Intensity Levels",
    description: "From light and subtle to bold and intense - find your perfect match.",
  },
  {
    icon: Star,
    title: "Community Reviews",
    description: "Read authentic reviews and ratings from fellow matcha enthusiasts.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Why Matcha Lover?</h2>
          <p className="mt-3 text-muted-foreground">Your ultimate companion for discovering and enjoying matcha</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-card border-border/50">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-card-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
