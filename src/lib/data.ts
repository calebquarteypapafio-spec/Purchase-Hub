
import type { Product } from '@/types';

//
// To use your own product images, replace the `image` URLs below.
//
// For example, you can add your images to the `public/` folder
// and then reference them like this: `image: '/your-image-name.jpg'`
//
let products: Product[] = [
  // Home Goods
  {
    id: '1',
    name: 'Modern Ceramic Vase',
    description:
      'A sleek and minimalist ceramic vase, perfect for adding a modern touch to any room. Its neutral color complements any decor style, making it a versatile piece for your home.',
    price: 45.0,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1974&auto=format&fit=crop',
    seller: 'CasaDecor',
    keyFeatures: 'Minimalist design, High-quality ceramic, Matte finish',
  },
  {
    id: '15',
    name: 'Scented Soy Candle',
    description: 'A hand-poured soy candle with a calming lavender and vanilla scent. Long-lasting burn time and comes in a stylish amber glass jar.',
    price: 25.00,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1614232301226-9a27b3e1a0b9?q=80&w=1974&auto=format&fit=crop',
    seller: 'The Glow Co.',
    keyFeatures: 'Natural soy wax, 40+ hour burn time, Essential oil fragrance'
  },
  {
    id: '11',
    name: 'Handwoven Wool Rug',
    description:
      'Warm up your living space with this beautiful handwoven wool rug. The intricate geometric pattern and rich texture add character and comfort to any room.',
    price: 350.0,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1618220252344-8ec9162448b1?q=80&w=2127&auto=format&fit=crop',
    seller: 'Weaver & Loom',
    keyFeatures: '100% natural wool, Handwoven by artisans, Durable and soft',
  },
  // Apparel
  {
    id: '2',
    name: 'Linen Blend Jumpsuit',
    description:
      'Stay chic and comfortable in this lightweight linen blend jumpsuit. Featuring a relaxed fit and a waist tie to create a flattering silhouette. Perfect for a day out or a casual evening.',
    price: 95.0,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1622339543336-3a5840087199?q=80&w=1964&auto=format&fit=crop',
    seller: 'Urban Threads',
    keyFeatures: 'Breathable linen blend, Adjustable waist tie, Relaxed fit',
  },
  {
    id: '16',
    name: 'Classic Cotton T-Shirt',
    description: 'A wardrobe staple, this classic t-shirt is made from 100% premium cotton for a soft and comfortable fit. Perfect for layering or wearing on its own.',
    price: 30.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop',
    seller: 'Basics Co.',
    keyFeatures: '100% premium cotton, Tagless design, Modern fit'
  },
  {
    id: '17',
    name: 'Denim Jacket',
    description: 'A timeless denim jacket that adds a cool, casual layer to any outfit. Made from durable denim with a slightly worn-in look.',
    price: 110.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?q=80&w=2074&auto=format&fit=crop',
    seller: 'Urban Threads',
    keyFeatures: 'Durable cotton denim, Classic styling, Metal button closure'
  },
  // Electronics
  {
    id: '3',
    name: 'Portable Bluetooth Speaker',
    description:
      'Take your music anywhere with this compact and powerful Bluetooth speaker. It delivers crystal-clear sound, has a 12-hour battery life, and is water-resistant, making it ideal for any adventure.',
    price: 75.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1589256469223-959b2085c8b7?q=80&w=2070&auto=format&fit=crop',
    seller: 'SoundWave',
    keyFeatures: '12-hour battery, IPX7 water-resistant, Compact design',
  },
  {
    id: '12',
    name: 'Retro Flip Clock',
    description:
      'A stylish and iconic timepiece for your desk or mantle. This retro flip clock combines classic mechanical design with modern precision for a unique decorative piece.',
    price: 88.0,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1612423284934-438a8f7a94c3?q=80&w=1974&auto=format&fit=crop',
    seller: 'Timeless Tech',
    keyFeatures: 'Automatic page turning, Stainless steel frame, Easy-to-read numbers',
  },
  {
    id: '18',
    name: 'Wireless Charging Pad',
    description: 'Charge your devices without the clutter of cables. This sleek wireless charging pad is compatible with all Qi-enabled smartphones and devices.',
    price: 40.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1545695249-dec3999a41a6?q=80&w=2070&auto=format&fit=crop',
    seller: 'PowerUp',
    keyFeatures: 'Fast charging capable, Qi-certified, Minimalist design'
  },
  // Furniture
  {
    id: '7',
    name: 'Ergonomic Office Chair',
    description:
      'Upgrade your workspace with this ergonomic office chair designed for maximum comfort and support. Features adjustable lumbar support, armrests, and a breathable mesh back.',
    price: 250.0,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1974&auto=format&fit=crop',
    seller: 'WorkSpace Solutions',
    keyFeatures: 'Adjustable lumbar support, Breathable mesh, Smooth-rolling casters',
  },
  {
    id: '25',
    name: 'Solid Oak Side Table',
    description: 'A beautifully crafted side table made from solid oak. Its simple, timeless design makes it a versatile piece for any living room or bedroom.',
    price: 180.00,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1974&auto=format&fit=crop',
    seller: 'Oak & Co.',
    keyFeatures: '100% solid oak, Natural oil finish, Minimalist design'
  },
  {
    id: '26',
    name: 'Mid-Century Modern Bookcase',
    description: 'A stylish and functional bookcase with a mid-century modern aesthetic. Features clean lines, tapered legs, and ample shelving for your books and decor.',
    price: 450.00,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1618600780491-193de3557542?q=80&w=1974&auto=format&fit=crop',
    seller: 'Retro Living',
    keyFeatures: 'Solid wood construction, Four spacious shelves, Tapered legs'
  },
  // Food & Drink
  {
    id: '8',
    name: 'Gourmet Coffee Bean Set',
    description:
      'Explore a world of flavor with this set of three single-origin gourmet coffee beans. Ethically sourced and roasted to perfection for a superior coffee experience.',
    price: 55.0,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1559493233-132338988755?q=80&w=1974&auto=format&fit=crop',
    seller: 'The Daily Grind',
    keyFeatures: '3 single-origin varieties, Whole bean, Ethically sourced',
  },
  {
    id: '14',
    name: 'Organic Herbal Tea Set',
    description:
      'A curated collection of organic herbal teas designed to soothe, energize, and inspire. Includes six different blends, from calming chamomile to invigorating peppermint.',
    price: 32.0,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1556745753-b2904692b3cd?q=80&w=1974&auto=format&fit=crop',
    seller: 'The Tea Leaf',
    keyFeatures: 'USDA certified organic, 6 unique blends, Caffeine-free options',
  },
  {
    id: '27',
    name: 'Artisanal Chocolate Bars',
    description: 'A set of four small-batch artisanal chocolate bars. Experience unique flavor profiles from around the world, from dark and fruity to rich and nutty.',
    price: 38.00,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1587869387229-236b53351908?q=80&w=1974&auto=format&fit=crop',
    seller: 'Cocoa Crafters',
    keyFeatures: 'Bean-to-bar chocolate, Set of 4, Ethically sourced cocoa'
  },
  // Accessories
  {
    id: '9',
    name: 'Luxury Silk Scarf',
    description:
      'A timeless and versatile accessory, this 100% silk scarf features a beautiful, intricate pattern. Adds a touch of elegance to any outfit and feels incredibly soft against the skin.',
    price: 65.0,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=2069&auto=format&fit=crop',
    seller: 'Elegance Defined',
    keyFeatures: '100% pure silk, Hand-rolled edges, Vibrant print',
  },
  {
    id: '13',
    name: 'Minimalist Leather Wallet',
    description:
      'A slim and sophisticated wallet designed to carry your essentials without the bulk. Handcrafted from full-grain leather that will develop a beautiful patina over time.',
    price: 58.0,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1620925928893-c603c9837945?q=80&w=2070&auto=format&fit=crop',
    seller: 'Artisan Leather',
    keyFeatures: 'Full-grain leather, Slim profile, Holds 4-6 cards',
  },
  {
    id: '28',
    name: 'Canvas Tote Bag',
    description: 'A durable and stylish canvas tote bag, perfect for daily use. Spacious enough to carry your laptop, books, and other essentials.',
    price: 42.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1544441893-675d73b31985?q=80&w=2070&auto=format&fit=crop',
    seller: 'Everyday Carry',
    keyFeatures: 'Heavy-duty canvas, Interior pocket, Comfortable straps'
  },
  // New Products
  {
    id: '29',
    name: 'Linen Sheet Set',
    description: 'Experience ultimate comfort with this 100% pure linen sheet set. Breathable, durable, and gets softer with every wash. Includes a flat sheet, fitted sheet, and two pillowcases.',
    price: 220.00,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1606046456235-e162a47a2538?q=80&w=2070&auto=format&fit=crop',
    seller: 'CasaDecor',
    keyFeatures: '100% pure linen, Breathable and hypoallergenic, Oeko-Tex certified'
  },
  {
    id: '30',
    name: 'Acacia Wood Cutting Board',
    description: 'A beautiful and functional cutting board made from durable acacia wood. Its natural grain makes it a stunning serving platter as well.',
    price: 48.00,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1551189033-b1a45a943769?q=80&w=2070&auto=format&fit=crop',
    seller: 'KitchenWares',
    keyFeatures: 'Durable acacia wood, Reversible design, Juice groove'
  },
  {
    id: '31',
    name: 'Chunky Wool Beanie',
    description: 'Stay warm and stylish with this chunky knit beanie. Made from a soft and cozy merino wool blend.',
    price: 35.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1598104428459-a0447a1c3b8a?q=80&w=1974&auto=format&fit=crop',
    seller: 'Basics Co.',
    keyFeatures: 'Merino wool blend, Chunky knit design, Cuffed brim'
  },
  {
    id: '32',
    name: 'Leather Ankle Boots',
    description: 'Versatile and chic, these leather ankle boots are a must-have for any wardrobe. Features a comfortable block heel and side zipper.',
    price: 150.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1603579329482-3e4b7b3b9b0e?q=80&w=1974&auto=format&fit=crop',
    seller: 'Urban Threads',
    keyFeatures: 'Genuine leather, 2-inch block heel, Side-zip closure'
  },
  {
    id: '33',
    name: 'Noise-Cancelling Headphones',
    description: 'Immerse yourself in sound with these high-fidelity noise-cancelling headphones. Over-ear design for maximum comfort and up to 30 hours of playtime.',
    price: 299.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop',
    seller: 'SoundWave',
    keyFeatures: 'Active Noise Cancellation, 30-hour battery, Bluetooth 5.0'
  },
  {
    id: '34',
    name: 'Smartwatch Fitness Tracker',
    description: 'Track your fitness, receive notifications, and more with this sleek smartwatch. Features a vibrant AMOLED display and multiple sport modes.',
    price: 180.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1544117519-31a4b7192273?q=80&w=2070&auto=format&fit=crop',
    seller: 'PowerUp',
    keyFeatures: 'Heart rate monitoring, GPS tracking, Water-resistant'
  },
  {
    id: '35',
    name: 'Velvet Accent Chair',
    description: 'Add a pop of color and luxury to your living space with this plush velvet accent chair. Features a modern design with gold-finished metal legs.',
    price: 320.00,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1594013589498-698144a7d353?q=80&w=1974&auto=format&fit=crop',
    seller: 'Retro Living',
    keyFeatures: 'Plush velvet upholstery, High-density foam cushion, Gold metal legs'
  },
  {
    id: '36',
    name: 'Industrial Coffee Table',
    description: 'A rustic yet modern coffee table combining a solid mango wood top with a sturdy iron frame. A perfect centerpiece for your living room.',
    price: 400.00,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?q=80&w=2070&auto=format&fit=crop',
    seller: 'Oak & Co.',
    keyFeatures: 'Solid mango wood top, Powder-coated iron frame, Lower shelf for storage'
  },
  {
    id: '37',
    name: 'Artisanal Wildflower Honey',
    description: 'Pure, raw, and unfiltered wildflower honey sourced from local apiaries. A truly natural sweetener with a complex, floral taste.',
    price: 18.00,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?q=80&w=1974&auto=format&fit=crop',
    seller: 'The Bee Keeper',
    keyFeatures: 'Raw & Unfiltered, Sourced from local bees, 12oz glass jar'
  },
  {
    id: '38',
    name: 'Small-Batch Habanero Hot Sauce',
    description: 'A fiery and flavorful hot sauce made with fresh habanero peppers, carrots, and a blend of spices. Perfect for adding a kick to any meal.',
    price: 15.00,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1625242940250-44e05452a8e7?q=80&w=1974&auto=format&fit=crop',
    seller: 'Fiery Foods',
    keyFeatures: 'Small-batch production, All-natural ingredients, Medium-high heat'
  },
  {
    id: '39',
    name: 'Durable Canvas Backpack',
    description: 'A versatile and rugged backpack made from waxed canvas and full-grain leather details. Features a padded laptop sleeve and multiple pockets for organization.',
    price: 130.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb68c6a62?q=80&w=1974&auto=format&fit=crop',
    seller: 'Everyday Carry',
    keyFeatures: 'Waxed canvas body, Leather accents, Padded 15-inch laptop sleeve'
  },
  {
    id: '40',
    name: 'Classic Polarized Sunglasses',
    description: 'Protect your eyes in style with these timeless sunglasses. Featuring polarized lenses to reduce glare and 100% UV protection.',
    price: 85.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2070&auto=format&fit=crop',
    seller: 'Elegance Defined',
    keyFeatures: 'Polarized lenses, 100% UV400 protection, Lightweight frame'
  }
];

// READ all
export const getProducts = () => products;

// READ one
export const getProductById = (id: string) => {
  return products.find((p) => p.id === id);
};

// CREATE
export const addProduct = (productData: Omit<Product, 'id'>) => {
  const newProduct: Product = {
    ...productData,
    id: Date.now().toString(),
  };
  products = [newProduct, ...products];
  return newProduct;
};

// UPDATE
export const updateProduct = (id: string, productData: Partial<Omit<Product, 'id'>>) => {
  let updatedProduct: Product | undefined;
  products = products.map((p) => {
    if (p.id === id) {
      updatedProduct = { ...p, ...productData };
      return updatedProduct;
    }
    return p;
  });
  return updatedProduct;
};

// DELETE
export const deleteProduct = (id: string) => {
  const productExists = products.some(p => p.id === id);
  if (productExists) {
    products = products.filter((p) => p.id !== id);
    return { success: true };
  }
  return { success: false, message: "Product not found." };
};
