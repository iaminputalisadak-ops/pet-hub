USE pet_hub;

-- Main pet categories
INSERT INTO categories (name, slug, description, icon, parent_id, sort_order) VALUES
('Dog Supplies UK', 'dog-supplies', 'Expert-reviewed dog toys, beds, grooming, and feeding guides for UK pet owners.', '🐕', NULL, 1),
('Cat Supplies UK', 'cat-supplies', 'Top-rated cat toys, beds, litter trays, and care guides.', '🐱', NULL, 2),
('Fish Supplies UK', 'fish-supplies', 'Aquarium tanks, filters, food, and setup guides.', '🐠', NULL, 3),
('Small Pet Supplies UK', 'small-pet-supplies', 'Rabbit, guinea pig, and small pet essentials.', '🐰', NULL, 4);

-- Dog subcategories
INSERT INTO categories (name, slug, description, icon, parent_id, sort_order) VALUES
('Best Dog Toys UK', 'dog-toys', 'Interactive, chew, and enrichment toys', '🎾', 1, 1),
('Best Dog Beds UK', 'dog-beds', 'Orthopaedic, cooling, and heated beds', '😴', 1, 2),
('Dog Grooming UK', 'dog-grooming', 'Brushes, shampoos, and grooming kits', '✂', 1, 3),
('Dog Bowls & Feeding', 'dog-bowls', 'Slow feeders, elevated bowls, and travel sets', '🍽', 1, 4);

-- Cat subcategories
INSERT INTO categories (name, slug, description, icon, parent_id, sort_order) VALUES
('Best Cat Toys UK', 'cat-toys', 'Interactive, puzzle, and wand toys', '🐱', 2, 1),
('Best Cat Beds UK', 'cat-beds', 'Radiator, heated, and igloo beds', '🐈', 2, 2),
('Cat Scratching Posts UK', 'cat-scratching-posts', 'Protect furniture with quality scratchers', '🐾', 2, 3),
('Cat Litter Trays UK', 'cat-litter-trays', 'Hooded, open, and self-cleaning options', '📦', 2, 4);

-- Fish subcategories
INSERT INTO categories (name, slug, description, icon, parent_id, sort_order) VALUES
('Aquariums & Tanks', 'fish-tanks', 'Starter kits and custom setups', '🌎', 3, 1),
('Lighting & Heaters', 'aquarium-lighting', 'LED lights and temperature control', '💡', 3, 2),
('Aquarium Decor', 'aquarium-decor', 'Plants, rocks, driftwood, and ornaments', '🍃', 3, 3),
('Fish Food UK', 'fish-food', 'Flakes, pellets, and frozen food', '🍤', 3, 4);

-- Additional dog subcategories
INSERT INTO categories (name, slug, description, icon, parent_id, sort_order) VALUES
('Best Dog Collars and Leashes UK', 'dog-collars', 'Collars, harnesses, and leads for every breed', '🦴', 1, 5),
('Dog Training UK', 'dog-training', 'Training aids, clickers, and treats', '🎓', 1, 6),
('Dog Health Care UK', 'dog-health', 'Supplements, dental care, and wellness essentials', '🩺', 1, 7),
('Best Dog Food', 'dog-food', 'Dry, wet, and raw food for every life stage', '🍖', 1, 8);

-- Additional cat subcategories
INSERT INTO categories (name, slug, description, icon, parent_id, sort_order) VALUES
('Best Cat Collars UK', 'cat-collars', 'Safety collars, tags, and harnesses', '🔔', 2, 5),
('Best Cat Grooming UK', 'cat-grooming', 'Brushes, nail clippers, and grooming kits', '🧴', 2, 6),
('Best Cat Food UK', 'cat-food', 'Wet, dry, and grain-free cat food', '🐟', 2, 7),
('Cat Health Care UK', 'cat-health', 'Supplements, dental, and wellness care', '🩺', 2, 8),
('Kitten Care UK Guide', 'kitten-care', 'Everything you need for a new kitten', '🐾', 2, 9);

-- Additional fish subcategories
INSERT INTO categories (name, slug, description, icon, parent_id, sort_order) VALUES
('Fish Tank Filters and Pumps', 'aquarium-filters', 'Filters, pumps, and air stones', '🌀', 3, 5),
('Aquarium Water Treatment and Testing', 'aquarium-water', 'Conditioners, test kits, and treatments', '🧪', 3, 6),
('Aquarium Setup Guide', 'aquarium-setup', 'Step-by-step guide to setting up a tank', '📋', 3, 7),
('Fish Health UK Guide', 'fish-health', 'Recognise and treat common fish illnesses', '🩺', 3, 8),
('Fish Species Guide UK', 'fish-species', 'Care guides for popular aquarium species', '🐟', 3, 9);

-- Small pet subcategories
INSERT INTO categories (name, slug, description, icon, parent_id, sort_order) VALUES
('Best Rabbit Food UK', 'rabbit-food', 'Hay, pellets, and healthy treats', '🥕', 4, 1),
('Best Small Pet Bedding UK', 'small-pet-bedding', 'Safe, absorbent bedding for small pets', '🛏', 4, 2),
('Best Rabbit Hutches & Small Pet Cages UK', 'rabbit-hutches', 'Hutches, cages, and enclosures', '🏠', 4, 3),
('Best Small Pet Toys & Chews UK', 'small-pet-toys', 'Chews, tunnels, and enrichment toys', '🧸', 4, 4),
('Small Pet Health & Grooming Guide UK', 'small-pet-health', 'Health, grooming, and care essentials', '🩺', 4, 5);

-- Featured products
INSERT INTO products (name, slug, description, image_url, affiliate_url, category_id, is_featured, sort_order) VALUES
('KONG Classic Dog Toy', 'kong-classic-dog-toy', 'Durable rubber toy for chewing, stuffing, and enrichment. Vet recommended.', 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400', 'https://amazon.co.uk', 5, 1, 1),
('Orthopaedic Dog Bed', 'orthopaedic-dog-bed', 'Memory foam support for joints. Washable cover. Ideal for senior dogs.', 'https://images.unsplash.com/photo-1548199971-03cce0bbc87b?w=400', 'https://amazon.co.uk', 6, 1, 2),
('Cat Water Fountain', 'cat-water-fountain', 'Filtered flowing water encourages cats to drink more. Quiet motor.', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400', 'https://amazon.co.uk', 9, 1, 3),
('FURminator Brush', 'furminator-brush', 'Reduces shedding by up to 90%. Professional deshedding tool.', 'https://images.unsplash.com/photo-1450778869188-41d0601e046e?w=400', 'https://amazon.co.uk', 7, 1, 4);

-- Blog posts / guides
INSERT INTO posts (title, slug, excerpt, content, post_type, category_id, published_at) VALUES
('Best Interactive Dog Toys for Mental Stimulation', 'best-interactive-dog-toys', 'Discover the best puzzle feeders, chew toys, and enrichment games to keep your dog mentally stimulated and happy.', '<h2>Why Mental Stimulation Matters</h2><p>Dogs need more than physical exercise — mental enrichment prevents boredom, reduces destructive behaviour, and keeps your pet happy.</p><h2>Top Picks</h2><p>From KONG classics to puzzle feeders, we review the best options for every breed and budget.</p>', 'blog', 5, '2026-06-29 10:00:00'),
('How Can I Help My Pet Lose Weight Safely?', 'pet-weight-loss-guide', 'Quick Answer: Consult your vet for a target weight and feeding plan, switch to measured portions, and increase daily activity gradually.', '<h2>Safe Weight Loss for Pets</h2><p>Obesity affects over half of UK pets. A vet-supervised plan with proper portion control and regular exercise is the safest approach.</p>', 'guide', 1, '2026-06-27 10:00:00'),
('Puppy Collar Guide UK: First Collar, Sizing & Safety', 'puppy-collar-guide-uk', 'Quick Answer: Puppies should start wearing a lightweight, flat collar from around 8-10 weeks for identification purposes.', '<h2>Choosing Your Puppy''s First Collar</h2><p>Start with a lightweight, adjustable flat collar. Ensure you can fit two fingers between the collar and neck.</p>', 'guide', 1, '2026-06-25 10:00:00'),
('Cat Food Ingredients Guide', 'cat-food-ingredients-guide', 'Learn what to look for on cat food labels and which ingredients support feline health.', '<h2>Reading Cat Food Labels</h2><p>Look for named protein sources, taurine, and minimal fillers. Avoid excessive carbohydrates in dry food.</p>', 'guide', 2, '2026-06-29 10:00:00');

-- FAQs
INSERT INTO faqs (question, answer, page_slug, sort_order) VALUES
('What are the best pet supplies for new pet owners?', 'New pet owners should start with the essentials: a comfortable bed, food and water bowls, a collar and lead (for dogs), a litter tray (for cats), grooming tools, and a selection of safe toys. Our buying guides cover everything you need for dogs, cats, and fish.', 'home', 1),
('How often should pet toys be replaced?', 'Inspect toys weekly for damage. Replace any toy with loose parts, tears, or sharp edges immediately. Most soft toys last 1-3 months, while durable rubber toys can last 6-12 months depending on your pet''s chewing strength.', 'home', 2),
('What supplies do indoor cats need?', 'Indoor cats need vertical space (cat trees), scratching posts, interactive toys, puzzle feeders, at least two litter trays, window perches for enrichment, and regular play sessions.', 'home', 3),
('Are expensive pet products worth it?', 'Not always. Quality matters more than price. A well-made mid-range product often outperforms the cheapest and most expensive options. Our guides help you find the best value for money across every category.', 'home', 4);
