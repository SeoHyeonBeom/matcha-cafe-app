import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, Leaf, Droplets, Sparkles, MapPin, DollarSign } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Drink, Ingredient, Cafe } from "@/lib/types"

interface DrinkDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function DrinkDetailPage({ params }: DrinkDetailPageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: drinkData } = await supabase
    .from("drinks")
    .select(`
      *,
      cafe:cafes (*),
      drink_ingredients (
        ingredient:ingredients (*)
      )
    `)
    .eq("id", id)
    .single()

  if (!drinkData) {
    notFound()
  }

  const drink: Drink = {
    ...drinkData,
    cafe: drinkData.cafe as Cafe,
    ingredients: drinkData.drink_ingredients?.map((di: { ingredient: Ingredient }) => di.ingredient) || [],
  }

  const intensityLabels = ["", "Light", "Mild", "Medium", "Strong", "Intense"]
  const sweetnessLabels = ["", "None", "Low", "Medium", "Sweet", "Very Sweet"]

  const categoryLabels: Record<string, string> = {
    matcha_type: "Matcha",
    milk: "Milk",
    sweetener: "Sweetener",
    topping: "Topping",
    flavor: "Flavor",
  }

  const groupedIngredients = drink.ingredients?.reduce(
    (acc, ingredient) => {
      if (!acc[ingredient.category]) {
        acc[ingredient.category] = []
      }
      acc[ingredient.category].push(ingredient)
      return acc
    },
    {} as Record<string, Ingredient[]>,
  )

  const isVegan = drink.ingredients?.every((i) => i.is_vegan) ?? true
  const isDairyFree = drink.ingredients?.every((i) => i.is_dairy_free) ?? true

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <Link href="/drinks">
            <Button variant="ghost" size="sm" className="gap-2 mb-6">
              <ChevronLeft className="h-4 w-4" />
              Back to Drinks
            </Button>
          </Link>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary">
              <Image
                src={drink.image_url || "/placeholder.svg?height=600&width=600&query=matcha drink latte green tea"}
                alt={drink.name}
                fill
                className="object-cover"
                priority
              />
              {drink.is_signature && (
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Signature
                </Badge>
              )}
              {drink.is_seasonal && (
                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">Seasonal</Badge>
              )}
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">{drink.name}</h1>
                {drink.cafe && (
                  <Link href={`/cafes/${drink.cafe.id}`}>
                    <p className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {drink.cafe.name}
                    </p>
                  </Link>
                )}
              </div>

              {drink.price && (
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold text-primary">${drink.price.toFixed(2)}</span>
                </div>
              )}

              <p className="text-muted-foreground text-lg">{drink.description}</p>

              {/* Characteristics */}
              <Card className="bg-secondary/50">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-3 text-card-foreground">Characteristics</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Leaf className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Matcha Intensity</p>
                        <p className="font-medium text-card-foreground">{intensityLabels[drink.matcha_intensity]}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                        <Droplets className="h-5 w-5 text-accent-foreground" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Sweetness</p>
                        <p className="font-medium text-card-foreground">{sweetnessLabels[drink.sweetness_level]}</p>
                      </div>
                    </div>
                  </div>

                  {/* Dietary badges */}
                  <div className="flex gap-2 mt-4">
                    {isVegan && (
                      <Badge variant="outline" className="bg-primary/10 border-primary/30">
                        Vegan
                      </Badge>
                    )}
                    {isDairyFree && (
                      <Badge variant="outline" className="bg-primary/10 border-primary/30">
                        Dairy Free
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Ingredients */}
              {drink.ingredients && drink.ingredients.length > 0 && (
                <Card className="bg-card">
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-4 text-card-foreground">Ingredients</h3>
                    <div className="space-y-4">
                      {Object.entries(groupedIngredients || {}).map(([category, categoryIngredients]) => (
                        <div key={category}>
                          <p className="text-xs text-muted-foreground mb-2">{categoryLabels[category] || category}</p>
                          <div className="flex flex-wrap gap-2">
                            {categoryIngredients.map((ingredient) => (
                              <Badge key={ingredient.id} variant="secondary" className="text-sm">
                                {ingredient.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Cafe CTA */}
              {drink.cafe && (
                <Card className="bg-card border-primary/20">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Available at</p>
                        <p className="font-semibold text-card-foreground">{drink.cafe.name}</p>
                        <p className="text-sm text-muted-foreground">{drink.cafe.address}</p>
                      </div>
                      <Link href={`/cafes/${drink.cafe.id}`}>
                        <Button>View Cafe</Button>
                      </Link>
                    </div>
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
