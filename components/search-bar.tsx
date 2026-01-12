"use client"

import { Search, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onFilterClick?: () => void
  placeholder?: string
  showFilter?: boolean
}

export function SearchBar({
  value,
  onChange,
  onFilterClick,
  placeholder = "Search cafes or drinks...",
  showFilter = true,
}: SearchBarProps) {
  return (
    <div className="flex items-center gap-2 w-full max-w-2xl">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-10 h-12 text-base bg-card border-border/60 focus-visible:ring-primary/30"
        />
      </div>
      {showFilter && (
        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 shrink-0 border-border/60 bg-transparent"
          onClick={onFilterClick}
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span className="sr-only">Filter options</span>
        </Button>
      )}
    </div>
  )
}
