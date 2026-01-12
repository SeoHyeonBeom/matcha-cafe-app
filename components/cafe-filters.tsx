"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import type { CafeFilter } from "@/lib/types"

interface CafeFiltersProps {
  isOpen: boolean
  onClose: () => void
  filters: CafeFilter
  onFiltersChange: (filters: CafeFilter) => void
}

const tagOptions = [
  { value: "traditional", label: "Traditional" },
  { value: "modern", label: "Modern" },
  { value: "wifi", label: "WiFi" },
  { value: "quiet", label: "Quiet" },
  { value: "instagram_worthy", label: "Instagram Worthy" },
  { value: "laptop_friendly", label: "Laptop Friendly" },
  { value: "vegan_friendly", label: "Vegan Friendly" },
  { value: "outdoor_seating", label: "Outdoor Seating" },
  { value: "cozy", label: "Cozy" },
  { value: "premium", label: "Premium" },
]

const priceLevels = [
  { value: 1, label: "$" },
  { value: 2, label: "$$" },
  { value: 3, label: "$$$" },
  { value: 4, label: "$$$$" },
]

export function CafeFilters({ isOpen, onClose, filters, onFiltersChange }: CafeFiltersProps) {
  const toggleTag = (tag: string) => {
    const currentTags = filters.tags || []
    const newTags = currentTags.includes(tag) ? currentTags.filter((t) => t !== tag) : [...currentTags, tag]
    onFiltersChange({ ...filters, tags: newTags.length > 0 ? newTags : undefined })
  }

  const togglePriceLevel = (level: number) => {
    const currentLevels = filters.priceLevel || []
    const newLevels = currentLevels.includes(level)
      ? currentLevels.filter((l) => l !== level)
      : [...currentLevels, level]
    onFiltersChange({ ...filters, priceLevel: newLevels.length > 0 ? newLevels : undefined })
  }

  const clearFilters = () => {
    onFiltersChange({})
  }

  const hasActiveFilters =
    (filters.tags && filters.tags.length > 0) ||
    (filters.priceLevel && filters.priceLevel.length > 0) ||
    filters.minRating

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-96 overflow-y-auto">
        <SheetHeader className="mb-6">
          <div className="flex items-center justify-between">
            <SheetTitle>Filter Cafes</SheetTitle>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear all
              </Button>
            )}
          </div>
        </SheetHeader>

        <div className="space-y-8">
          {/* Price Level */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Price Level</Label>
            <div className="flex flex-wrap gap-2">
              {priceLevels.map((level) => (
                <Badge
                  key={level.value}
                  variant={filters.priceLevel?.includes(level.value) ? "default" : "outline"}
                  className="cursor-pointer text-sm px-4 py-2"
                  onClick={() => togglePriceLevel(level.value)}
                >
                  {level.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Minimum Rating */}
          <div>
            <Label className="text-sm font-medium mb-3 block">
              Minimum Rating: {filters.minRating?.toFixed(1) || "Any"}
            </Label>
            <Slider
              value={[filters.minRating || 0]}
              min={0}
              max={5}
              step={0.5}
              onValueChange={([value]) => onFiltersChange({ ...filters, minRating: value || undefined })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Any</span>
              <span>5.0</span>
            </div>
          </div>

          {/* Cafe Tags */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Cafe Type & Amenities</Label>
            <div className="flex flex-wrap gap-2">
              {tagOptions.map((tag) => (
                <Badge
                  key={tag.value}
                  variant={filters.tags?.includes(tag.value) ? "default" : "outline"}
                  className="cursor-pointer text-sm"
                  onClick={() => toggleTag(tag.value)}
                >
                  {tag.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Sort By */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Sort By</Label>
            <div className="flex flex-wrap gap-2">
              {[
                { value: "rating", label: "Top Rated" },
                { value: "review_count", label: "Most Reviews" },
                { value: "distance", label: "Nearest" },
              ].map((option) => (
                <Badge
                  key={option.value}
                  variant={filters.sortBy === option.value ? "default" : "outline"}
                  className="cursor-pointer text-sm"
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      sortBy: option.value as CafeFilter["sortBy"],
                    })
                  }
                >
                  {option.label}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t">
          <Button className="w-full" onClick={onClose}>
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
