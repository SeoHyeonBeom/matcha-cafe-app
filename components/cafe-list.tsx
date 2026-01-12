"use client"

import { CafeCard } from "@/components/cafe-card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Cafe } from "@/lib/types"

interface CafeListProps {
  cafes: Cafe[]
  isLoading?: boolean
  onCafeHover?: (cafe: Cafe | null) => void
  selectedCafe?: Cafe | null
}

export function CafeList({ cafes, isLoading, onCafeHover, selectedCafe }: CafeListProps) {
  if (isLoading) {
    return (
      <div className="grid gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex gap-4 p-4 rounded-lg border">
            <Skeleton className="w-24 h-24 rounded-lg shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (cafes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No cafes found matching your criteria.</p>
        <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or search query.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {cafes.map((cafe) => (
        <div
          key={cafe.id}
          onMouseEnter={() => onCafeHover?.(cafe)}
          onMouseLeave={() => onCafeHover?.(null)}
          className={`transition-all rounded-lg ${selectedCafe?.id === cafe.id ? "ring-2 ring-primary" : ""}`}
        >
          <CafeCard cafe={cafe} />
        </div>
      ))}
    </div>
  )
}
