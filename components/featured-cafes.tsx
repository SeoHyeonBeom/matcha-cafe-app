import { createClient } from "@/lib/supabase/server"
import { CafeCard } from "@/components/cafe-card"
import type { Cafe } from "@/lib/types"

export async function FeaturedCafes() {
  const supabase = await createClient()

  const { data: cafes } = await supabase
    .from("cafes")
    .select(`
      *,
      cafe_tags (tag)
    `)
    .order("rating", { ascending: false })
    .limit(6)

  const cafesWithTags: Cafe[] =
    cafes?.map((cafe) => ({
      ...cafe,
      tags: cafe.cafe_tags?.map((t: { tag: string }) => t.tag) || [],
    })) || []

  if (cafesWithTags.length === 0) {
    return (
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Featured Cafes</h2>
            <p className="text-muted-foreground">
              No cafes found. Please run the database seed script to populate data.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Top Rated Cafes</h2>
          <p className="mt-3 text-muted-foreground">Discover highly-rated matcha destinations loved by the community</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cafesWithTags.map((cafe) => (
            <CafeCard key={cafe.id} cafe={cafe} />
          ))}
        </div>
      </div>
    </section>
  )
}
