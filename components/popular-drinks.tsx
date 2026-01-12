import { createClient } from "@/lib/supabase/server"
import { DrinkCard } from "@/components/drink-card"
import type { Drink, Cafe } from "@/lib/types"

export async function PopularDrinks() {
  const supabase = await createClient()

  const { data: drinks } = await supabase
    .from("drinks")
    .select(`
      *,
      cafe:cafes (id, name)
    `)
    .eq("is_signature", true)
    .limit(8)

  const drinksWithCafe: Drink[] =
    drinks?.map((drink) => ({
      ...drink,
      cafe: drink.cafe as unknown as Cafe,
    })) || []

  if (drinksWithCafe.length === 0) {
    return null
  }

  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Signature Drinks</h2>
          <p className="mt-3 text-muted-foreground">Must-try matcha creations from our featured cafes</p>
        </div>

        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {drinksWithCafe.map((drink) => (
            <DrinkCard key={drink.id} drink={drink} showCafe />
          ))}
        </div>
      </div>
    </section>
  )
}
