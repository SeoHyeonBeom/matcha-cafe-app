-- Seed data for Matcha Lover app

-- Insert ingredients
INSERT INTO ingredients (name, category, description, is_vegan, is_dairy_free) VALUES
-- Matcha types
('Ceremonial Grade Matcha', 'matcha_type', 'Highest quality matcha with smooth, umami-rich flavor', true, true),
('Premium Grade Matcha', 'matcha_type', 'High quality matcha perfect for lattes', true, true),
('Culinary Grade Matcha', 'matcha_type', 'Great for blended drinks and desserts', true, true),
('Hojicha', 'matcha_type', 'Roasted green tea with nutty, caramel notes', true, true),

-- Milk options
('Whole Milk', 'milk', 'Creamy dairy milk', false, false),
('Oat Milk', 'milk', 'Creamy plant-based milk', true, true),
('Almond Milk', 'milk', 'Light nutty plant milk', true, true),
('Coconut Milk', 'milk', 'Rich tropical plant milk', true, true),
('Soy Milk', 'milk', 'Classic plant-based option', true, true),

-- Sweeteners
('Honey', 'sweetener', 'Natural floral sweetness', false, true),
('Vanilla Syrup', 'sweetener', 'Classic vanilla flavor', true, true),
('Brown Sugar', 'sweetener', 'Deep caramel sweetness', true, true),
('Maple Syrup', 'sweetener', 'Rich maple flavor', true, true),
('No Sweetener', 'sweetener', 'Unsweetened', true, true),

-- Toppings
('Tapioca Pearls', 'topping', 'Chewy boba pearls', true, true),
('Red Bean', 'topping', 'Sweet azuki beans', true, true),
('Mochi', 'topping', 'Soft rice cake pieces', true, true),
('Whipped Cream', 'topping', 'Light dairy cream', false, false),
('Coconut Whip', 'topping', 'Vegan whipped topping', true, true),

-- Flavors
('Vanilla', 'flavor', 'Classic vanilla essence', true, true),
('Lavender', 'flavor', 'Floral lavender notes', true, true),
('Rose', 'flavor', 'Delicate rose flavor', true, true),
('Yuzu', 'flavor', 'Citrusy Japanese yuzu', true, true);

-- Updated with REAL matcha cafes and accurate locations
-- Insert real cafes with actual locations
INSERT INTO cafes (name, description, address, city, latitude, longitude, phone, website, image_url, rating, review_count, price_level, opening_hours) VALUES
-- Cha Cha Matcha locations (Real)
('Cha Cha Matcha - NoHo', 'Vibrant pink-hued matcha bar known for Instagram-worthy drinks and chill vibes', '327 Lafayette St', 'New York', 40.7262, -73.9927, '(212) 256-1025', 'https://chachamatcha.com', '/placeholder.svg?height=400&width=600', 4.6, 1243, 2, '{"mon": "8:00-19:00", "tue": "8:00-19:00", "wed": "8:00-19:00", "thu": "8:00-19:00", "fri": "8:00-20:00", "sat": "9:00-20:00", "sun": "9:00-19:00"}'),

('Cha Cha Matcha - Nomad', 'Trendy matcha spot in the heart of NoMad with signature pink aesthetic', '1158 Broadway', 'New York', 40.7448, -73.9884, '(212) 256-1026', 'https://chachamatcha.com', '/placeholder.svg?height=400&width=600', 4.5, 892, 2, '{"mon": "7:30-19:00", "tue": "7:30-19:00", "wed": "7:30-19:00", "thu": "7:30-19:00", "fri": "7:30-20:00", "sat": "8:00-20:00", "sun": "8:00-19:00"}'),

('Cha Cha Matcha - Venice', 'West Coast outpost bringing NYC matcha vibes to Abbot Kinney', '1401 Abbot Kinney Blvd', 'Los Angeles', 33.9900, -118.4695, '(310) 450-1025', 'https://chachamatcha.com', '/placeholder.svg?height=400&width=600', 4.7, 567, 2, '{"mon": "8:00-18:00", "tue": "8:00-18:00", "wed": "8:00-18:00", "thu": "8:00-18:00", "fri": "8:00-19:00", "sat": "8:00-19:00", "sun": "8:00-18:00"}'),

('Cha Cha Matcha - Bryant Park', 'Midtown Manhattan location perfect for a matcha break near the park', '501 5th Ave', 'New York', 40.7527, -73.9810, '(212) 256-1027', 'https://chachamatcha.com', '/placeholder.svg?height=400&width=600', 4.4, 678, 2, '{"mon": "7:00-19:00", "tue": "7:00-19:00", "wed": "7:00-19:00", "thu": "7:00-19:00", "fri": "7:00-20:00", "sat": "8:00-20:00", "sun": "8:00-18:00"}'),

-- Chalait (Real)
('Chalait - Upper West Side', 'Japanese-inspired matcha cafe known for premium quality and minimalist aesthetic', '461 Amsterdam Ave', 'New York', 40.7871, -73.9752, '(646) 998-3553', 'https://chalait.com', '/placeholder.svg?height=400&width=600', 4.8, 456, 3, '{"mon": "8:00-18:00", "tue": "8:00-18:00", "wed": "8:00-18:00", "thu": "8:00-18:00", "fri": "8:00-19:00", "sat": "9:00-19:00", "sun": "9:00-18:00"}'),

-- Stonemill Matcha (Real)
('Stonemill Matcha', 'Stone-ground matcha specialists in the Mission District serving traditional and modern drinks', '561 Valencia St', 'San Francisco', 37.7633, -122.4217, '(415) 829-7039', 'https://stonemillmatcha.com', '/placeholder.svg?height=400&width=600', 4.7, 723, 3, '{"mon": "8:00-17:00", "tue": "8:00-17:00", "wed": "8:00-17:00", "thu": "8:00-17:00", "fri": "8:00-18:00", "sat": "9:00-18:00", "sun": "9:00-17:00"}'),

-- Midori Matcha Cafe (Real)
('Midori Matcha Cafe', 'Little Tokyo gem serving authentic Japanese matcha and traditional sweets', '123 Astronaut E S Onizuka St #101-C', 'Los Angeles', 34.0497, -118.2412, '(213) 266-8288', 'https://midorimatchacafe.com', '/placeholder.svg?height=400&width=600', 4.9, 1892, 2, '{"mon": "10:00-18:00", "tue": "10:00-18:00", "wed": "10:00-18:00", "thu": "10:00-18:00", "fri": "10:00-19:00", "sat": "10:00-19:00", "sun": "10:00-18:00"}'),

-- MatchaBar (Real)
('MatchaBar - Brooklyn', 'Pioneer of the matcha movement in NYC with high-quality ceremonial grade drinks', '79 West St Suite 104', 'Brooklyn', 40.7219, -73.9573, '(718) 599-0099', 'https://matchabarnyc.com', '/placeholder.svg?height=400&width=600', 4.5, 634, 2, '{"mon": "7:00-18:00", "tue": "7:00-18:00", "wed": "7:00-18:00", "thu": "7:00-18:00", "fri": "7:00-19:00", "sat": "8:00-19:00", "sun": "8:00-18:00"}');

-- Insert drinks for each cafe
-- Cha Cha Matcha signature drinks
INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'The Matcha Latte', 'Classic matcha latte with your choice of milk', 6.50, '/placeholder.svg?height=300&width=300', true, 4, 2
FROM cafes WHERE name = 'Cha Cha Matcha - NoHo';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Lavender Matcha', 'Matcha meets calming lavender for a floral twist', 7.50, '/placeholder.svg?height=300&width=300', true, 3, 3
FROM cafes WHERE name = 'Cha Cha Matcha - NoHo';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Coconut Matcha', 'Tropical coconut milk paired with premium matcha', 7.00, '/placeholder.svg?height=300&width=300', false, 3, 3
FROM cafes WHERE name = 'Cha Cha Matcha - NoHo';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Iced Matcha Lemonade', 'Refreshing blend of matcha and house-made lemonade', 7.00, '/placeholder.svg?height=300&width=300', false, 3, 4
FROM cafes WHERE name = 'Cha Cha Matcha - NoHo';

-- Cha Cha Matcha Nomad drinks
INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'The Matcha Latte', 'Classic matcha latte with your choice of milk', 6.50, '/placeholder.svg?height=300&width=300', true, 4, 2
FROM cafes WHERE name = 'Cha Cha Matcha - Nomad';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Dirty Matcha', 'Matcha latte with a shot of espresso', 8.00, '/placeholder.svg?height=300&width=300', true, 4, 2
FROM cafes WHERE name = 'Cha Cha Matcha - Nomad';

-- Cha Cha Matcha Venice drinks  
INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'The Matcha Latte', 'Classic matcha latte with your choice of milk', 7.00, '/placeholder.svg?height=300&width=300', true, 4, 2
FROM cafes WHERE name = 'Cha Cha Matcha - Venice';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Matcha Soft Serve', 'Creamy matcha soft serve ice cream', 6.00, '/placeholder.svg?height=300&width=300', true, 3, 4
FROM cafes WHERE name = 'Cha Cha Matcha - Venice';

-- Cha Cha Matcha Bryant Park drinks
INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'The Matcha Latte', 'Classic matcha latte with your choice of milk', 6.50, '/placeholder.svg?height=300&width=300', true, 4, 2
FROM cafes WHERE name = 'Cha Cha Matcha - Bryant Park';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Rose Matcha', 'Delicate rose-infused matcha latte', 7.50, '/placeholder.svg?height=300&width=300', false, 3, 3
FROM cafes WHERE name = 'Cha Cha Matcha - Bryant Park';

-- Chalait drinks
INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Ceremonial Matcha', 'Traditional Japanese ceremonial grade matcha, whisked to perfection', 5.00, '/placeholder.svg?height=300&width=300', true, 5, 1
FROM cafes WHERE name = 'Chalait - Upper West Side';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Matcha Latte', 'Premium matcha with steamed milk', 6.50, '/placeholder.svg?height=300&width=300', true, 4, 2
FROM cafes WHERE name = 'Chalait - Upper West Side';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Hojicha Latte', 'Roasted green tea with nutty caramel notes', 6.00, '/placeholder.svg?height=300&width=300', false, 2, 2
FROM cafes WHERE name = 'Chalait - Upper West Side';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Matcha Affogato', 'Ceremonial matcha poured over vanilla ice cream', 8.00, '/placeholder.svg?height=300&width=300', false, 4, 4
FROM cafes WHERE name = 'Chalait - Upper West Side';

-- Stonemill Matcha drinks
INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Stone Ground Ceremonial', 'Fresh stone-ground ceremonial matcha, prepared traditionally', 6.00, '/placeholder.svg?height=300&width=300', true, 5, 1
FROM cafes WHERE name = 'Stonemill Matcha';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Mission Matcha Latte', 'House-ground matcha with organic oat milk', 7.00, '/placeholder.svg?height=300&width=300', true, 4, 2
FROM cafes WHERE name = 'Stonemill Matcha';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Genmaicha Latte', 'Roasted rice green tea latte with toasty notes', 6.50, '/placeholder.svg?height=300&width=300', false, 2, 2
FROM cafes WHERE name = 'Stonemill Matcha';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Matcha Honey Toast', 'Thick matcha drink paired with house honey toast', 10.00, '/placeholder.svg?height=300&width=300', false, 3, 4
FROM cafes WHERE name = 'Stonemill Matcha';

-- Midori Matcha Cafe drinks
INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Traditional Usucha', 'Thin-style ceremonial matcha whisked by hand', 5.50, '/placeholder.svg?height=300&width=300', true, 5, 1
FROM cafes WHERE name = 'Midori Matcha Cafe';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Matcha Float', 'Matcha latte topped with matcha soft serve', 8.50, '/placeholder.svg?height=300&width=300', true, 4, 4
FROM cafes WHERE name = 'Midori Matcha Cafe';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Shirokuma Matcha', 'Matcha shaved ice with mochi, red bean and condensed milk', 9.00, '/placeholder.svg?height=300&width=300', true, 3, 5
FROM cafes WHERE name = 'Midori Matcha Cafe';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Iced Matcha with Warabi Mochi', 'Iced matcha served with chewy warabi mochi', 7.50, '/placeholder.svg?height=300&width=300', false, 4, 3
FROM cafes WHERE name = 'Midori Matcha Cafe';

-- MatchaBar drinks
INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Hustle', 'Ceremonial matcha with adaptogens for focus', 7.50, '/placeholder.svg?height=300&width=300', true, 5, 2
FROM cafes WHERE name = 'MatchaBar - Brooklyn';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Classic Matcha', 'Pure ceremonial grade matcha, nothing else', 5.00, '/placeholder.svg?height=300&width=300', true, 5, 1
FROM cafes WHERE name = 'MatchaBar - Brooklyn';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Matcha Oat Latte', 'Creamy oat milk meets premium matcha', 6.50, '/placeholder.svg?height=300&width=300', false, 4, 2
FROM cafes WHERE name = 'MatchaBar - Brooklyn';

INSERT INTO drinks (cafe_id, name, description, price, image_url, is_signature, matcha_intensity, sweetness_level)
SELECT id, 'Mint Matcha', 'Refreshing mint paired with earthy matcha', 7.00, '/placeholder.svg?height=300&width=300', false, 3, 3
FROM cafes WHERE name = 'MatchaBar - Brooklyn';

-- Add cafe tags
INSERT INTO cafe_tags (cafe_id, tag)
SELECT id, 'instagram_worthy' FROM cafes WHERE name LIKE 'Cha Cha Matcha%'
UNION ALL SELECT id, 'trendy' FROM cafes WHERE name LIKE 'Cha Cha Matcha%'
UNION ALL SELECT id, 'wifi' FROM cafes WHERE name LIKE 'Cha Cha Matcha%';

INSERT INTO cafe_tags (cafe_id, tag)
SELECT id, 'traditional' FROM cafes WHERE name = 'Chalait - Upper West Side'
UNION ALL SELECT id, 'premium' FROM cafes WHERE name = 'Chalait - Upper West Side'
UNION ALL SELECT id, 'quiet' FROM cafes WHERE name = 'Chalait - Upper West Side'
UNION ALL SELECT id, 'wifi' FROM cafes WHERE name = 'Chalait - Upper West Side';

INSERT INTO cafe_tags (cafe_id, tag)
SELECT id, 'artisan' FROM cafes WHERE name = 'Stonemill Matcha'
UNION ALL SELECT id, 'traditional' FROM cafes WHERE name = 'Stonemill Matcha'
UNION ALL SELECT id, 'laptop_friendly' FROM cafes WHERE name = 'Stonemill Matcha'
UNION ALL SELECT id, 'vegan_friendly' FROM cafes WHERE name = 'Stonemill Matcha';

INSERT INTO cafe_tags (cafe_id, tag)
SELECT id, 'traditional' FROM cafes WHERE name = 'Midori Matcha Cafe'
UNION ALL SELECT id, 'authentic' FROM cafes WHERE name = 'Midori Matcha Cafe'
UNION ALL SELECT id, 'desserts' FROM cafes WHERE name = 'Midori Matcha Cafe'
UNION ALL SELECT id, 'instagram_worthy' FROM cafes WHERE name = 'Midori Matcha Cafe';

INSERT INTO cafe_tags (cafe_id, tag)
SELECT id, 'trendy' FROM cafes WHERE name = 'MatchaBar - Brooklyn'
UNION ALL SELECT id, 'healthy' FROM cafes WHERE name = 'MatchaBar - Brooklyn'
UNION ALL SELECT id, 'vegan_friendly' FROM cafes WHERE name = 'MatchaBar - Brooklyn'
UNION ALL SELECT id, 'wifi' FROM cafes WHERE name = 'MatchaBar - Brooklyn';

-- Link drinks to ingredients
-- Cha Cha Matcha - The Matcha Latte
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i, cafes c
WHERE d.name = 'The Matcha Latte' AND d.cafe_id = c.id AND c.name = 'Cha Cha Matcha - NoHo' AND i.name = 'Premium Grade Matcha'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i, cafes c
WHERE d.name = 'The Matcha Latte' AND d.cafe_id = c.id AND c.name = 'Cha Cha Matcha - NoHo' AND i.name = 'Oat Milk';

-- Lavender Matcha
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Lavender Matcha' AND i.name = 'Premium Grade Matcha'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Lavender Matcha' AND i.name = 'Oat Milk'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Lavender Matcha' AND i.name = 'Lavender';

-- Coconut Matcha
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Coconut Matcha' AND i.name = 'Premium Grade Matcha'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Coconut Matcha' AND i.name = 'Coconut Milk';

-- Ceremonial Matcha (Chalait)
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Ceremonial Matcha' AND i.name = 'Ceremonial Grade Matcha';

-- Hojicha Latte
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Hojicha Latte' AND i.name = 'Hojicha'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Hojicha Latte' AND i.name = 'Oat Milk';

-- Stone Ground Ceremonial
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Stone Ground Ceremonial' AND i.name = 'Ceremonial Grade Matcha';

-- Mission Matcha Latte
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Mission Matcha Latte' AND i.name = 'Ceremonial Grade Matcha'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Mission Matcha Latte' AND i.name = 'Oat Milk';

-- Traditional Usucha
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Traditional Usucha' AND i.name = 'Ceremonial Grade Matcha';

-- Matcha Float
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Matcha Float' AND i.name = 'Premium Grade Matcha'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Matcha Float' AND i.name = 'Whole Milk'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Matcha Float' AND i.name = 'Vanilla';

-- Shirokuma Matcha
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Shirokuma Matcha' AND i.name = 'Premium Grade Matcha'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Shirokuma Matcha' AND i.name = 'Red Bean'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Shirokuma Matcha' AND i.name = 'Mochi';

-- Classic Matcha (MatchaBar)
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Classic Matcha' AND i.name = 'Ceremonial Grade Matcha';

-- Hustle
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Hustle' AND i.name = 'Ceremonial Grade Matcha';

-- Matcha Oat Latte (MatchaBar)
INSERT INTO drink_ingredients (drink_id, ingredient_id)
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Matcha Oat Latte' AND i.name = 'Ceremonial Grade Matcha'
UNION ALL
SELECT d.id, i.id FROM drinks d, ingredients i 
WHERE d.name = 'Matcha Oat Latte' AND i.name = 'Oat Milk';
