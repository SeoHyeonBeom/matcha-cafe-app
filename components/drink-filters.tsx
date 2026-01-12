"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Skeleton } from "@/components/ui/skeleton"
import { createClient } from "@/lib/supabase/client"
import type { DrinkFilter, Ingredient } from "@/lib/types"

interface DrinkFiltersProps {
  isOpen: boolean
  onClose: () => void
  filters: DrinkFilter
  onFiltersChange: (filters: DrinkFilter) => void
}

const intensityLabels = ["Light", "Mild", "Medium", "Strong", "Intense"]
const sweetnessLabels = ["None", "Low", "Medium", "Sweet", "Very Sweet"]

export function DrinkFilters({ isOpen, onClose, filters, onFiltersChange }: DrinkFiltersProps) {
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchIngredients = async () => {
      const supabase = createClient()
      const { data } = await supabase.from("ingredients").select("*").order("category").order("name")
      setIngredients(data || [])
      setIsLoading(false)
    }

    if (isOpen) {
      fetchIngredients()
    }
  }, [isOpen])

  const toggleIngredient = (ingredientId: string) => {
    const currentIngredients = filters.ingredients || []
    const newIngredients = currentIngredients.includes(ingredientId)
      ? currentIngredients.filter((i) => i !== ingredientId)
      : [...currentIngredients, ingredientId]
    onFiltersChange({ ...filters, ingredients: newIngredients.length > 0 ? newIngredients : undefined })
  }

  const toggleIntensity = (level: number) => {
    const current = filters.matchaIntensity || []
    const newLevels = current.includes(level) ? current.filter((l) => l !== level) : [...current, level]
    onFiltersChange({ ...filters, matchaIntensity: newLevels.length > 0 ? newLevels : undefined })
  }

  const toggleSweetness = (level: number) => {
    const current = filters.sweetnessLevel || []
    const newLevels = current.includes(level) ? current.filter((l) => l !== level) : [...current, level]
    onFiltersChange({ ...filters, sweetnessLevel: newLevels.length > 0 ? newLevels : undefined })
  }

  const clearFilters = () => {
    onFiltersChange({})
  }

  const hasActiveFilters =
    (filters.ingredients && filters.ingredients.length > 0) ||
    (filters.matchaIntensity && filters.matchaIntensity.length > 0) ||
    (filters.sweetnessLevel && filters.sweetnessLevel.length > 0) ||
    filters.isVegan ||
    filters.isDairyFree ||
    filters.priceMax

  const groupedIngredients = ingredients.reduce(
    (acc, ingredient) => {
      if (!acc[ingredient.category]) {
        acc[ingredient.category] = []
      }
      acc[ingredient.category].push(ingredient)
      return acc
    },
    {} as Record<string, Ingredient[]>,
  )

  const categoryLabels: Record<string, string> = {
    matcha_type: "Matcha Type",
    milk: "Milk Options",
    sweetener: "Sweeteners",
    topping: "Toppings",
    flavor: "Flavors",
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-[420px] overflow-y-auto">
        <SheetHeader className="mb-6">
          <div className="flex items-center justify-between">
            <SheetTitle>Filter Drinks</SheetTitle>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear all
              </Button>
            )}
          </div>
        </SheetHeader>

        <div className="space-y-8">
          {/* Matcha Intensity */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Matcha Intensity</Label>
            <div className="flex flex-wrap gap-2">
              {intensityLabels.map((label, index) => (
                <Badge
                  key={index}
                  variant={filters.matchaIntensity?.includes(index + 1) ? "default" : "outline"}
                  className="cursor-pointer text-sm"
                  onClick={() => toggleIntensity(index + 1)}
                >
                  {label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Sweetness Level */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Sweetness Level</Label>
            <div className="flex flex-wrap gap-2">
              {sweetnessLabels.map((label, index) => (
                <Badge
                  key={index}
                  variant={filters.sweetnessLevel?.includes(index + 1) ? "default" : "outline"}
                  className="cursor-pointer text-sm"
                  onClick={() => toggleSweetness(index + 1)}
                >
                  {label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Dietary Preferences */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Dietary Preferences</Label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="vegan" className="text-sm font-normal cursor-pointer">
                  Vegan Only
                </Label>
                <Switch
                  id="vegan"
                  checked={filters.isVegan || false}
                  onCheckedChange={(checked) => onFiltersChange({ ...filters, isVegan: checked || undefined })}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="dairy-free" className="text-sm font-normal cursor-pointer">
                  Dairy Free
                </Label>
                <Switch
                  id="dairy-free"
                  checked={filters.isDairyFree || false}
                  onCheckedChange={(checked) => onFiltersChange({ ...filters, isDairyFree: checked || undefined })}
                />
              </div>
            </div>
          </div>

          {/* Max Price */}
          <div>
            <Label className="text-sm font-medium mb-3 block">
              Max Price: {filters.priceMax ? `$${filters.priceMax}` : "Any"}
            </Label>
            <Slider
              value={[filters.priceMax || 20]}
              min={0}
              max={20}
              step={1}
              onValueChange={([value]) =>
                onFiltersChange({ ...filters, priceMax: value === 20 ? undefined : value || undefined })
              }
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>$0</span>
              <span>$20+</span>
            </div>
          </div>

          {/* Ingredients by Category */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Filter by Ingredients</Label>
            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i}>
                    <Skeleton className="h-4 w-24 mb-2" />
                    <div className="flex flex-wrap gap-2">
                      {Array.from({ length: 4 }).map((_, j) => (
                        <Skeleton key={j} className="h-6 w-16" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {Object.entries(groupedIngredients).map(([category, categoryIngredients]) => (
                  <div key={category}>
                    <p className="text-xs text-muted-foreground mb-2">{categoryLabels[category] || category}</p>
                    <div className="flex flex-wrap gap-2">
                      {categoryIngredients.map((ingredient) => (
                        <Badge
                          key={ingredient.id}
                          variant={filters.ingredients?.includes(ingredient.id) ? "default" : "outline"}
                          className="cursor-pointer text-xs"
                          onClick={() => toggleIngredient(ingredient.id)}
                        >
                          {ingredient.name}
                          {ingredient.is_vegan && (
                            <span className="ml-1 text-[10px] opacity-70" title="Vegan">
                              V
                            </span>
                          )}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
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
