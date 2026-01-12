-- Matcha Lover Database Schema
-- Tables for cafes, drinks, ingredients, and user favorites

-- Cafes table - stores matcha cafe information with location data
CREATE TABLE cafes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  phone TEXT,
  website TEXT,
  image_url TEXT,
  rating DECIMAL(2, 1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  price_level INTEGER DEFAULT 2 CHECK (price_level >= 1 AND price_level <= 4),
  opening_hours JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ingredients table - matcha and drink ingredients
CREATE TABLE ingredients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL, -- 'matcha_type', 'milk', 'sweetener', 'topping', 'flavor'
  description TEXT,
  is_vegan BOOLEAN DEFAULT FALSE,
  is_dairy_free BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Drinks table - matcha drinks offered by cafes
CREATE TABLE drinks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cafe_id UUID REFERENCES cafes(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2),
  image_url TEXT,
  is_signature BOOLEAN DEFAULT FALSE,
  is_seasonal BOOLEAN DEFAULT FALSE,
  matcha_intensity INTEGER DEFAULT 3 CHECK (matcha_intensity >= 1 AND matcha_intensity <= 5),
  sweetness_level INTEGER DEFAULT 3 CHECK (sweetness_level >= 1 AND sweetness_level <= 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Drink ingredients junction table
CREATE TABLE drink_ingredients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  drink_id UUID REFERENCES drinks(id) ON DELETE CASCADE,
  ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
  is_optional BOOLEAN DEFAULT FALSE,
  UNIQUE(drink_id, ingredient_id)
);

-- Cafe tags for filtering
CREATE TABLE cafe_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cafe_id UUID REFERENCES cafes(id) ON DELETE CASCADE,
  tag TEXT NOT NULL, -- 'wifi', 'outdoor_seating', 'pet_friendly', 'traditional', 'modern', etc.
  UNIQUE(cafe_id, tag)
);

-- User favorites (for future auth implementation)
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  cafe_id UUID REFERENCES cafes(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, cafe_id)
);

-- Create indexes for better search performance
CREATE INDEX idx_cafes_city ON cafes(city);
CREATE INDEX idx_cafes_location ON cafes(latitude, longitude);
CREATE INDEX idx_cafes_rating ON cafes(rating DESC);
CREATE INDEX idx_drinks_cafe ON drinks(cafe_id);
CREATE INDEX idx_drinks_matcha_intensity ON drinks(matcha_intensity);
CREATE INDEX idx_drink_ingredients_drink ON drink_ingredients(drink_id);
CREATE INDEX idx_drink_ingredients_ingredient ON drink_ingredients(ingredient_id);
CREATE INDEX idx_ingredients_category ON ingredients(category);
CREATE INDEX idx_cafe_tags_cafe ON cafe_tags(cafe_id);
CREATE INDEX idx_cafe_tags_tag ON cafe_tags(tag);

-- Full text search index for cafes
CREATE INDEX idx_cafes_search ON cafes USING GIN (to_tsvector('english', name || ' ' || COALESCE(description, '') || ' ' || city));

-- Full text search index for drinks
CREATE INDEX idx_drinks_search ON drinks USING GIN (to_tsvector('english', name || ' ' || COALESCE(description, '')));
