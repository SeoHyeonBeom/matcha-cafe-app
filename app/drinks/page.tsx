import { Suspense } from "react"
import { DrinksPageContent } from "@/components/drinks-page-content"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Skeleton } from "@/components/ui/skeleton"

function DrinksLoading() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="aspect-square rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function DrinksPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<DrinksLoading />}>
          <DrinksPageContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
