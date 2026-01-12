"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Leaf, MapPin, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SearchBar } from "@/components/search-bar"

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/cafes?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/50 to-background py-20 md:py-32">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Leaf className="h-4 w-4" />
            Discover Premium Matcha Experiences
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
            Find Your Perfect <span className="text-primary">Matcha</span> Moment
          </h1>

          <p className="mb-10 text-lg text-muted-foreground md:text-xl text-pretty">
            Explore the finest matcha cafes near you. Get personalized drink recommendations based on your taste
            preferences and discover hidden gems in your city.
          </p>

          <div className="flex flex-col items-center gap-4">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSearch()
              }}
              className="w-full flex justify-center"
            >
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search cafes, drinks, or neighborhoods..."
                showFilter={false}
              />
            </form>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button variant="default" size="lg" className="gap-2" onClick={() => router.push("/cafes")}>
                <MapPin className="h-4 w-4" />
                Explore Cafes
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 bg-transparent"
                onClick={() => router.push("/drinks")}
              >
                <Sparkles className="h-4 w-4" />
                Find Drinks
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
