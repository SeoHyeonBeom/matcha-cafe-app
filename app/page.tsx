import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturedCafes } from "@/components/featured-cafes"
import { PopularDrinks } from "@/components/popular-drinks"
import { FeaturesSection } from "@/components/features-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturedCafes />
        <PopularDrinks />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  )
}
