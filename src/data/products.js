/**
 * Mock product data for the e-commerce store.
 * Contains 30 products across 5 categories.
 */

export const categories = [
    { id: 'electronics', name: 'Electronics', icon: '🔌', color: '#3498db' },
    { id: 'clothing', name: 'Clothing', icon: '👕', color: '#e74c3c' },
    { id: 'home', name: 'Home & Kitchen', icon: '🏠', color: '#2ecc71' },
    { id: 'books', name: 'Books', icon: '📚', color: '#f39c12' },
    { id: 'sports', name: 'Sports & Outdoors', icon: '⚽', color: '#9b59b6' },
    { id: 'beauty', name: 'Beauty & Care', icon: '💄', color: '#e91e63' },
];

export const banners = [
    {
        id: 1,
        title: 'Mega Electronics Sale',
        subtitle: 'Up to 60% off on top brands',
        bg: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
        color: '#fff',
        cta: 'Shop Now',
        category: 'electronics',
    },
    {
        id: 2,
        title: 'Fashion Week Deals',
        subtitle: 'New arrivals starting at $9.99',
        bg: 'linear-gradient(135deg, #834d9b, #d04ed6)',
        color: '#fff',
        cta: 'Explore Fashion',
        category: 'clothing',
    },
    {
        id: 3,
        title: 'Home Makeover Festival',
        subtitle: 'Refresh your space with premium decor',
        bg: 'linear-gradient(135deg, #11998e, #38ef7d)',
        color: '#fff',
        cta: 'Shop Home',
        category: 'home',
    },
    {
        id: 4,
        title: 'Book Bonanza',
        subtitle: 'Bestsellers from $4.99',
        bg: 'linear-gradient(135deg, #F2994A, #F2C94C)',
        color: '#1a1a2e',
        cta: 'Browse Books',
        category: 'books',
    },
];

export const products = [
    // ── Electronics ────────────────────────────────
    {
        id: 1,
        title: 'Wireless Noise-Cancelling Headphones Pro',
        price: 249.99,
        originalPrice: 349.99,
        description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and Hi-Res audio support. Features adaptive sound control and speak-to-chat technology.',
        category: 'electronics',
        rating: 4.7,
        reviewCount: 2847,
        images: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
            'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600',
            'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=600',
        ],
        inStock: true,
        seller: 'AudioTech Pro',
        features: [
            'Active Noise Cancellation',
            '30-hour battery life',
            'Hi-Res Audio certified',
            'Multipoint connection',
            'Touch controls',
        ],
        reviews: [
            { user: 'MusicLover42', rating: 5, comment: 'Best headphones I have ever owned. The noise cancellation is incredible!', date: '2025-12-15' },
            { user: 'TechReviewer', rating: 4, comment: 'Great sound quality. Slightly heavy for long sessions.', date: '2025-11-28' },
            { user: 'DailyCommuter', rating: 5, comment: 'Perfect for airplane travel. Battery lasts forever.', date: '2025-10-10' },
        ],
    },
    {
        id: 2,
        title: 'Ultra HD 4K Smart TV 55"',
        price: 599.99,
        originalPrice: 899.99,
        description: 'Stunning 55-inch 4K UHD display with HDR10+, Dolby Vision, and built-in streaming apps. Smart voice control and sleek bezel-less design.',
        category: 'electronics',
        rating: 4.5,
        reviewCount: 1923,
        images: [
            'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600',
            'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=600',
        ],
        inStock: true,
        seller: 'VisionMax',
        features: ['4K UHD Resolution', 'HDR10+ & Dolby Vision', 'Built-in Streaming', 'Voice Control', '120Hz Refresh Rate'],
        reviews: [
            { user: 'MovieBuff', rating: 5, comment: 'Picture quality is absolutely stunning. Worth every penny!', date: '2026-01-05' },
            { user: 'GamerPro', rating: 4, comment: 'Great for gaming with low input lag. Colors are vibrant.', date: '2025-12-20' },
        ],
    },
    {
        id: 3,
        title: 'Smartphone Pro Max 256GB',
        price: 1099.99,
        originalPrice: 1199.99,
        description: 'Flagship smartphone with 6.7" AMOLED display, triple camera system with 200MP main sensor, and all-day battery life.',
        category: 'electronics',
        rating: 4.8,
        reviewCount: 5621,
        images: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
            'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600',
        ],
        inStock: true,
        seller: 'MobileTech',
        features: ['6.7" AMOLED Display', '200MP Camera', '256GB Storage', '5G Connectivity', 'All-Day Battery'],
        reviews: [
            { user: 'PhotoEnthusiast', rating: 5, comment: 'Camera is mind-blowing. Best phone camera ever.', date: '2026-01-12' },
            { user: 'PowerUser', rating: 5, comment: 'Lightning fast performance. Battery easily lasts all day.', date: '2026-01-08' },
        ],
    },
    {
        id: 4,
        title: 'Wireless Charging Pad Station',
        price: 39.99,
        originalPrice: 59.99,
        description: '15W fast wireless charging pad compatible with all Qi-enabled devices. Sleek aluminum design with LED indicator.',
        category: 'electronics',
        rating: 4.3,
        reviewCount: 892,
        images: [
            'https://images.unsplash.com/photo-1586953208270-767889db5592?w=600',
        ],
        inStock: true,
        seller: 'ChargeUp',
        features: ['15W Fast Charging', 'Qi Compatible', 'LED Indicator', 'Anti-Slip Surface', 'Overheat Protection'],
        reviews: [
            { user: 'TechMinimalist', rating: 4, comment: 'Clean design, charges quickly. Love it!', date: '2025-11-15' },
        ],
    },
    {
        id: 5,
        title: 'Mechanical Gaming Keyboard RGB',
        price: 129.99,
        originalPrice: 179.99,
        description: 'Full-size mechanical keyboard with customizable RGB backlighting, Cherry MX switches, and dedicated macro keys.',
        category: 'electronics',
        rating: 4.6,
        reviewCount: 1456,
        images: [
            'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600',
            'https://images.unsplash.com/photo-1595225476474-87563907a212?w=600',
        ],
        inStock: true,
        seller: 'GameGear',
        features: ['Cherry MX Switches', 'Per-Key RGB', 'Macro Keys', 'USB Passthrough', 'Magnetic Wrist Rest'],
        reviews: [
            { user: 'ProGamer99', rating: 5, comment: 'Tactile feel is amazing. RGB customization is top-notch.', date: '2025-12-01' },
            { user: 'TypeWriter', rating: 4, comment: 'Great for both typing and gaming.', date: '2025-11-20' },
        ],
    },

    // ── Clothing ───────────────────────────────────
    {
        id: 6,
        title: 'Premium Slim-Fit Cotton T-Shirt',
        price: 24.99,
        originalPrice: 39.99,
        description: 'Ultra-soft 100% organic cotton t-shirt with a modern slim fit. Pre-shrunk fabric with reinforced stitching.',
        category: 'clothing',
        rating: 4.4,
        reviewCount: 3210,
        images: [
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
            'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600',
        ],
        inStock: true,
        seller: 'UrbanStyle',
        features: ['100% Organic Cotton', 'Slim Fit', 'Pre-shrunk', 'Breathable', 'Machine Washable'],
        reviews: [
            { user: 'FashionFirst', rating: 5, comment: 'Softest t-shirt I own. Fit is perfect!', date: '2025-12-18' },
            { user: 'CasualDresser', rating: 4, comment: 'Great quality for the price. Ordered 3 more.', date: '2025-11-30' },
        ],
    },
    {
        id: 7,
        title: 'Classic Denim Jacket — Vintage Wash',
        price: 79.99,
        originalPrice: 119.99,
        description: 'Timeless denim jacket with vintage wash finish. Features button front, chest pockets, and adjustable cuffs.',
        category: 'clothing',
        rating: 4.6,
        reviewCount: 1876,
        images: [
            'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600',
            'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600',
        ],
        inStock: true,
        seller: 'DenimCraft',
        features: ['Vintage Wash', 'Button Front', 'Chest Pockets', 'Adjustable Cuffs', '100% Cotton Denim'],
        reviews: [
            { user: 'VintageVibes', rating: 5, comment: 'Perfect wash color. Fits like a dream.', date: '2025-12-25' },
        ],
    },
    {
        id: 8,
        title: 'Athletic Performance Running Shoes',
        price: 134.99,
        originalPrice: 189.99,
        description: 'Lightweight running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole.',
        category: 'clothing',
        rating: 4.5,
        reviewCount: 2543,
        images: [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
            'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600',
        ],
        inStock: true,
        seller: 'RunElite',
        features: ['Responsive Cushioning', 'Breathable Mesh', 'Durable Outsole', 'Lightweight Design', 'Reflective Details'],
        reviews: [
            { user: 'MarathonRunner', rating: 5, comment: 'Best running shoes I have ever had. So comfortable!', date: '2026-01-02' },
            { user: 'FitnessFreak', rating: 4, comment: 'Great support and very lightweight.', date: '2025-12-14' },
        ],
    },
    {
        id: 9,
        title: 'Luxury Wool Blend Overcoat',
        price: 199.99,
        originalPrice: 349.99,
        description: 'Elegant wool blend overcoat with satin lining. Features peak lapels, double-breasted closure, and side pockets.',
        category: 'clothing',
        rating: 4.7,
        reviewCount: 654,
        images: [
            'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600',
        ],
        inStock: true,
        seller: 'ClassicWear',
        features: ['Wool Blend', 'Satin Lining', 'Peak Lapels', 'Double-Breasted', 'Side Pockets'],
        reviews: [
            { user: 'StyleKing', rating: 5, comment: 'Stunning coat. Gets compliments everywhere I go.', date: '2025-11-10' },
        ],
    },
    {
        id: 10,
        title: 'Stretch Comfort Chino Pants',
        price: 44.99,
        originalPrice: 64.99,
        description: 'Modern-fit chino pants with 4-way stretch fabric for all-day comfort. Wrinkle-resistant and easy care.',
        category: 'clothing',
        rating: 4.3,
        reviewCount: 1829,
        images: [
            'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600',
        ],
        inStock: true,
        seller: 'ComfortFit',
        features: ['4-Way Stretch', 'Wrinkle-Resistant', 'Modern Fit', 'Easy Care', 'Multiple Colors'],
        reviews: [
            { user: 'OfficeWorker', rating: 4, comment: 'Perfect for office and casual wear.', date: '2025-12-05' },
        ],
    },

    // ── Home & Kitchen ─────────────────────────────
    {
        id: 11,
        title: 'Professional Espresso Machine',
        price: 449.99,
        originalPrice: 649.99,
        description: 'Barista-quality espresso machine with 15-bar pump, built-in grinder, and milk frother. Makes café-quality drinks at home.',
        category: 'home',
        rating: 4.8,
        reviewCount: 1234,
        images: [
            'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600',
            'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
        ],
        inStock: true,
        seller: 'BrewMaster',
        features: ['15-Bar Pump', 'Built-in Grinder', 'Milk Frother', 'Programmable', 'Self-Cleaning'],
        reviews: [
            { user: 'CoffeeLover', rating: 5, comment: 'Makes amazing espresso. Saves me $5/day on coffee shop visits!', date: '2026-01-18' },
            { user: 'HomeBarista', rating: 5, comment: 'Professional quality at home. Best investment.', date: '2026-01-10' },
        ],
    },
    {
        id: 12,
        title: 'Smart Robot Vacuum Cleaner',
        price: 349.99,
        originalPrice: 499.99,
        description: 'AI-powered robot vacuum with LiDAR navigation, 3000Pa suction, and auto-empty station. Maps your home for efficient cleaning.',
        category: 'home',
        rating: 4.6,
        reviewCount: 2156,
        images: [
            'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600',
        ],
        inStock: true,
        seller: 'CleanBot',
        features: ['LiDAR Navigation', '3000Pa Suction', 'Auto-Empty Station', 'App Control', 'Multi-Floor Mapping'],
        reviews: [
            { user: 'BusyParent', rating: 5, comment: 'Life changing! My floors have never been cleaner.', date: '2025-12-28' },
        ],
    },
    {
        id: 13,
        title: 'Ceramic Non-Stick Cookware Set (10-Piece)',
        price: 159.99,
        originalPrice: 249.99,
        description: 'Complete 10-piece cookware set with ceramic non-stick coating. PFOA-free, dishwasher safe, and oven safe up to 450°F.',
        category: 'home',
        rating: 4.4,
        reviewCount: 978,
        images: [
            'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600',
        ],
        inStock: true,
        seller: 'KitchenPro',
        features: ['Ceramic Non-Stick', 'PFOA-Free', 'Dishwasher Safe', 'Oven Safe 450°F', '10-Piece Set'],
        reviews: [
            { user: 'HomeChef', rating: 4, comment: 'Great cookware set. Easy to clean and heats evenly.', date: '2025-11-22' },
        ],
    },
    {
        id: 14,
        title: 'Minimalist Desk Lamp with Wireless Charger',
        price: 69.99,
        originalPrice: 99.99,
        description: 'Elegant LED desk lamp with built-in wireless charger. Adjustable brightness, color temperature, and flexible arm.',
        category: 'home',
        rating: 4.5,
        reviewCount: 567,
        images: [
            'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600',
        ],
        inStock: true,
        seller: 'LightWorks',
        features: ['LED Lighting', 'Wireless Charger', 'Adjustable Brightness', 'Color Temperature Control', 'Flexible Arm'],
        reviews: [
            { user: 'WorkFromHome', rating: 5, comment: 'Perfect desk companion. Love the wireless charging feature.', date: '2025-12-10' },
        ],
    },
    {
        id: 15,
        title: 'Luxury Bamboo Bed Sheet Set (Queen)',
        price: 89.99,
        originalPrice: 149.99,
        description: '100% organic bamboo sheet set — silky smooth, hypoallergenic, and temperature-regulating. Includes fitted sheet, flat sheet, and 2 pillowcases.',
        category: 'home',
        rating: 4.9,
        reviewCount: 3421,
        images: [
            'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600',
        ],
        inStock: true,
        seller: 'SleepLux',
        features: ['100% Organic Bamboo', 'Hypoallergenic', 'Temperature-Regulating', 'Queen Size', '4-Piece Set'],
        reviews: [
            { user: 'SleepWell', rating: 5, comment: 'Incredibly soft. Best sheets I have ever slept on.', date: '2026-01-15' },
            { user: 'EcoShopper', rating: 5, comment: 'Love that they are organic and sustainable.', date: '2026-01-01' },
        ],
    },

    // ── Books ──────────────────────────────────────
    {
        id: 16,
        title: 'The Art of Innovation — Design Thinking',
        price: 18.99,
        originalPrice: 28.99,
        description: 'A comprehensive guide to design thinking and creative problem-solving. Learn how the world\'s top companies innovate.',
        category: 'books',
        rating: 4.6,
        reviewCount: 1456,
        images: [
            'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600',
        ],
        inStock: true,
        seller: 'BookHaven',
        features: ['Hardcover', '320 Pages', 'Full Color', 'Case Studies', 'Bestseller'],
        reviews: [
            { user: 'Innovator', rating: 5, comment: 'Changed how I approach problems. A must-read!', date: '2025-12-22' },
            { user: 'DesignStudent', rating: 4, comment: 'Great practical examples and frameworks.', date: '2025-11-15' },
        ],
    },
    {
        id: 17,
        title: 'JavaScript: The Definitive Guide (7th Ed)',
        price: 39.99,
        originalPrice: 49.99,
        description: 'The definitive reference for JavaScript programmers. Covers ES2020+ features, async programming, and modern frameworks.',
        category: 'books',
        rating: 4.8,
        reviewCount: 2891,
        images: [
            'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600',
        ],
        inStock: true,
        seller: 'TechBooks',
        features: ['7th Edition', '704 Pages', 'ES2020+', 'Code Examples', 'Reference Guide'],
        reviews: [
            { user: 'WebDev', rating: 5, comment: 'The JS bible. Essential for every developer.', date: '2026-01-08' },
        ],
    },
    {
        id: 18,
        title: 'Mindful Living: A Path to Inner Peace',
        price: 14.99,
        originalPrice: 22.99,
        description: 'A practical guide to mindfulness and meditation. Learn techniques for stress reduction, better sleep, and emotional well-being.',
        category: 'books',
        rating: 4.5,
        reviewCount: 987,
        images: [
            'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600',
        ],
        inStock: true,
        seller: 'WellnessReads',
        features: ['Paperback', '256 Pages', 'Guided Exercises', 'Audio Companion', 'Workbook Included'],
        reviews: [
            { user: 'PeacefulMind', rating: 5, comment: 'Transformed my daily routine. Highly recommended.', date: '2025-12-30' },
        ],
    },
    {
        id: 19,
        title: 'World History: A Visual Encyclopedia',
        price: 34.99,
        originalPrice: 54.99,
        description: 'Stunning visual encyclopedia covering 5,000 years of world history. Features over 1,000 images, maps, and timelines.',
        category: 'books',
        rating: 4.7,
        reviewCount: 654,
        images: [
            'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600',
        ],
        inStock: true,
        seller: 'KnowledgePress',
        features: ['Hardcover', '512 Pages', '1000+ Images', 'Maps & Timelines', 'Gift Quality'],
        reviews: [
            { user: 'HistoryBuff', rating: 5, comment: 'Beautiful book. Great for coffee table and education.', date: '2025-11-28' },
        ],
    },
    {
        id: 20,
        title: 'Sci-Fi Anthology: Futures Untold',
        price: 12.99,
        originalPrice: 19.99,
        description: 'A curated collection of 20 science fiction short stories from award-winning authors. Explore worlds beyond imagination.',
        category: 'books',
        rating: 4.4,
        reviewCount: 432,
        images: [
            'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600',
        ],
        inStock: false,
        seller: 'SciFiWorld',
        features: ['Paperback', '384 Pages', '20 Stories', 'Award-Winning Authors', 'New Release'],
        reviews: [
            { user: 'SciFiFan', rating: 4, comment: 'Great variety of stories. Some real gems in here.', date: '2025-12-15' },
        ],
    },

    // ── Sports & Outdoors ─────────────────────────
    {
        id: 21,
        title: 'Professional Yoga Mat — Extra Thick',
        price: 49.99,
        originalPrice: 79.99,
        description: 'Premium 6mm thick yoga mat with non-slip surface. Made from eco-friendly TPE material. Includes carrying strap.',
        category: 'sports',
        rating: 4.6,
        reviewCount: 2134,
        images: [
            'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600',
        ],
        inStock: true,
        seller: 'ZenFit',
        features: ['6mm Thick', 'Non-Slip Surface', 'Eco-Friendly TPE', 'Carrying Strap', 'Easy Clean'],
        reviews: [
            { user: 'YogaEveryDay', rating: 5, comment: 'Best yoga mat I have ever used. Great cushioning.', date: '2026-01-10' },
        ],
    },
    {
        id: 22,
        title: 'Adjustable Dumbbell Set (5-50 lbs)',
        price: 299.99,
        originalPrice: 449.99,
        description: 'Space-saving adjustable dumbbell set that replaces 15 sets of weights. Quick-change dial system from 5 to 50 lbs.',
        category: 'sports',
        rating: 4.7,
        reviewCount: 1567,
        images: [
            'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
        ],
        inStock: true,
        seller: 'IronPump',
        features: ['5-50 lbs Range', 'Quick-Change Dial', 'Space-Saving', 'Durable Build', 'Replaces 15 Sets'],
        reviews: [
            { user: 'HomeGym', rating: 5, comment: 'Replaced my entire dumbbell rack. Amazing product!', date: '2025-12-20' },
        ],
    },
    {
        id: 23,
        title: 'Waterproof Hiking Backpack 45L',
        price: 89.99,
        originalPrice: 139.99,
        description: 'Durable 45L hiking backpack with waterproof coating, multiple compartments, and ergonomic support system.',
        category: 'sports',
        rating: 4.5,
        reviewCount: 876,
        images: [
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
        ],
        inStock: true,
        seller: 'TrailBlazer',
        features: ['45L Capacity', 'Waterproof', 'Ergonomic Design', 'Multiple Compartments', 'Rain Cover Included'],
        reviews: [
            { user: 'HikerPro', rating: 5, comment: 'Survived a week-long trek. Extremely comfortable and durable.', date: '2025-11-25' },
        ],
    },
    {
        id: 24,
        title: 'Smart Fitness Watch with GPS',
        price: 199.99,
        originalPrice: 279.99,
        description: 'Advanced fitness tracker with built-in GPS, heart rate monitor, SpO2 sensor, and 7-day battery life. Water resistant to 50m.',
        category: 'sports',
        rating: 4.6,
        reviewCount: 3456,
        images: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
        ],
        inStock: true,
        seller: 'FitTech',
        features: ['Built-in GPS', 'Heart Rate Monitor', 'SpO2 Sensor', '7-Day Battery', '50m Water Resistant'],
        reviews: [
            { user: 'RunnerGirl', rating: 5, comment: 'Accurate GPS and heart rate. Love the long battery life!', date: '2026-01-14' },
            { user: 'SwimmerDad', rating: 4, comment: 'Works great for swimming. Tracks laps accurately.', date: '2025-12-28' },
        ],
    },
    {
        id: 25,
        title: 'Insulated Stainless Steel Water Bottle 32oz',
        price: 29.99,
        originalPrice: 44.99,
        description: 'Triple-insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free, leak-proof lid.',
        category: 'sports',
        rating: 4.8,
        reviewCount: 4567,
        images: [
            'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
        ],
        inStock: true,
        seller: 'HydroMax',
        features: ['Triple Insulation', '24hr Cold / 12hr Hot', 'BPA-Free', 'Leak-Proof', '32oz Capacity'],
        reviews: [
            { user: 'GymRat', rating: 5, comment: 'Keeps water ice cold all day. Best water bottle!', date: '2026-01-20' },
        ],
    },

    // ── Beauty & Care ──────────────────────────────
    {
        id: 26,
        title: 'Vitamin C Brightening Serum',
        price: 28.99,
        originalPrice: 45.99,
        description: 'Professional-grade 20% Vitamin C serum with hyaluronic acid and vitamin E. Brightens, firms, and protects skin.',
        category: 'beauty',
        rating: 4.7,
        reviewCount: 5432,
        images: [
            'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600',
        ],
        inStock: true,
        seller: 'GlowSkin',
        features: ['20% Vitamin C', 'Hyaluronic Acid', 'Vitamin E', 'Paraben-Free', 'Cruelty-Free'],
        reviews: [
            { user: 'SkinCareFan', rating: 5, comment: 'Visible results in just 2 weeks. My skin glows!', date: '2026-01-16' },
        ],
    },
    {
        id: 27,
        title: 'Professional Hair Dryer — Ionic Technology',
        price: 159.99,
        originalPrice: 229.99,
        description: 'Salon-quality hair dryer with ionic technology for faster drying and reduced frizz. Multiple heat and speed settings.',
        category: 'beauty',
        rating: 4.5,
        reviewCount: 1876,
        images: [
            'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
        ],
        inStock: true,
        seller: 'StylePro',
        features: ['Ionic Technology', 'Fast Drying', 'Multiple Settings', 'Concentrator Nozzle', 'Lightweight'],
        reviews: [
            { user: 'HairStylist', rating: 5, comment: 'Professional results at home. My hair has never looked better.', date: '2025-12-22' },
        ],
    },
    {
        id: 28,
        title: 'Organic Lip Balm Collection (6-Pack)',
        price: 15.99,
        originalPrice: 24.99,
        description: 'Set of 6 organic lip balms in assorted flavors. Made with beeswax, coconut oil, and shea butter. Long-lasting moisture.',
        category: 'beauty',
        rating: 4.4,
        reviewCount: 2345,
        images: [
            'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600',
        ],
        inStock: true,
        seller: 'NaturalGlow',
        features: ['Organic Ingredients', '6 Flavors', 'Beeswax Formula', 'Long-Lasting', 'Travel-Friendly'],
        reviews: [
            { user: 'LipCareQueen', rating: 4, comment: 'Great variety and amazing scents. Very moisturizing!', date: '2025-11-18' },
        ],
    },
    {
        id: 29,
        title: 'Electric Facial Cleansing Brush',
        price: 59.99,
        originalPrice: 89.99,
        description: 'Sonic facial cleansing brush with 5 speed settings and 3 brush heads. Removes 99.5% of dirt, oil, and makeup.',
        category: 'beauty',
        rating: 4.6,
        reviewCount: 1234,
        images: [
            'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600',
        ],
        inStock: true,
        seller: 'FaceGlow',
        features: ['Sonic Technology', '5 Speed Settings', '3 Brush Heads', 'Waterproof', 'USB Rechargeable'],
        reviews: [
            { user: 'CleanSkinFan', rating: 5, comment: 'My pores are visibly smaller. Skin feels so clean!', date: '2026-01-05' },
        ],
    },
    {
        id: 30,
        title: 'Luxury Perfume Gift Set — Designer Collection',
        price: 89.99,
        originalPrice: 149.99,
        description: 'Curated set of 5 designer mini perfumes in an elegant gift box. Features top fragrances from leading brands.',
        category: 'beauty',
        rating: 4.8,
        reviewCount: 876,
        images: [
            'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600',
        ],
        inStock: true,
        seller: 'FragranceLux',
        features: ['5 Mini Perfumes', 'Designer Brands', 'Gift Box', 'Long-Lasting', 'Travel Size'],
        reviews: [
            { user: 'PerfumeLover', rating: 5, comment: 'Perfect gift set! Every fragrance is amazing.', date: '2026-01-12' },
        ],
    },
];

/**
 * Get products by category
 */
export const getProductsByCategory = (categoryId) => {
    return products.filter((p) => p.category === categoryId);
};

/**
 * Get a single product by ID
 */
export const getProductById = (id) => {
    return products.find((p) => p.id === parseInt(id));
};

/**
 * Get featured/deal products (highest discount %)
 */
export const getFeaturedProducts = () => {
    return products
        .filter((p) => p.inStock)
        .sort((a, b) => {
            const discountA = ((a.originalPrice - a.price) / a.originalPrice) * 100;
            const discountB = ((b.originalPrice - b.price) / b.originalPrice) * 100;
            return discountB - discountA;
        })
        .slice(0, 8);
};

/**
 * Get top-rated products
 */
export const getTopRatedProducts = () => {
    return products
        .filter((p) => p.inStock && p.rating >= 4.5)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);
};

/**
 * Search products by query string
 */
export const searchProducts = (query) => {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return products.filter(
        (p) =>
            p.title.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
    );
};
