export interface Cafe {
  id: string
  name: string
  description: string | null
  address: string
  city: string
  latitude: number
  longitude: number
  phone: string | null
  website: string | null
  image_url: string | null
  rating: number
  review_count: number
  price_level: number
  opening_hours: Record<string, string> | null
  created_at?: string
  updated_at?: string
  tags?: string[]
  drinks?: Drink[]
  is_google_place?: boolean
  photos?: { url: string; attribution: string | null }[]
  reviews?: { author: string; rating: number; text: string; time: string }[]
}

export interface Ingredient {
  id: string
  name: string
  category: "matcha_type" | "milk" | "sweetener" | "topping" | "flavor"
  description: string | null
  is_vegan: boolean
  is_dairy_free: boolean
}

export interface Drink {
  id: string
  cafe_id: string
  name: string
  description: string | null
  price: number | null
  image_url: string | null
  is_signature: boolean
  is_seasonal: boolean
  matcha_intensity: number
  sweetness_level: number
  created_at: string
  updated_at: string
  cafe?: Cafe
  ingredients?: Ingredient[]
}

export interface DrinkFilter {
  matchaIntensity?: number[]
  sweetnessLevel?: number[]
  ingredients?: string[]
  isVegan?: boolean
  isDairyFree?: boolean
  priceMax?: number
}

export interface CafeFilter {
  city?: string
  tags?: string[]
  priceLevel?: number[]
  minRating?: number
  sortBy?: "rating" | "distance" | "review_count"
}

export interface Location {
  latitude: number
  longitude: number
}
