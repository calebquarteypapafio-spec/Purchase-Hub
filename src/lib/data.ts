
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
    id: '41',
    name: 'Geometric Throw Pillow',
    description: 'A stylish geometric-patterned throw pillow to add a modern accent to your sofa or bed. Made from a soft and durable cotton-linen blend.',
    price: 35.00,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop&v=2',
    seller: 'CasaDecor',
    keyFeatures: 'Cotton-linen blend, Zipper closure, Hypoallergenic fill'
  },
  {
    id: '42',
    name: 'Marble Coaster Set',
    description: 'Protect your surfaces in style with this set of four elegant marble coasters. Each coaster has a unique natural pattern and a non-slip cork base.',
    price: 30.00,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1610427382218-e3da545f4315?q=80&w=2070&auto=format&fit=crop&v=2',
    seller: 'The Glow Co.',
    keyFeatures: '100% natural marble, Set of 4, Cork backing'
  },
  // Apparel
  {
    id: '43',
    name: 'Cashmere Blend Sweater',
    description: 'A luxuriously soft cashmere blend sweater that provides warmth without the bulk. A timeless piece for any wardrobe.',
    price: 180.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1588195889039-0824639e4695?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Urban Threads',
    keyFeatures: 'Cashmere & merino wool, Crew neck, Ribbed cuffs & hem'
  },
  {
    id: '44',
    name: 'Tailored Linen Shorts',
    description: 'Stay cool and look sharp with these tailored linen shorts. Perfect for warm weather, they offer a clean, polished look.',
    price: 75.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1616213799691-38321fde258c?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Basics Co.',
    keyFeatures: '100% linen, Flat front design, Side and back pockets'
  },
  // Electronics
  {
    id: '45',
    name: 'Mechanical Keyboard',
    description: 'Experience a superior typing feel with this mechanical keyboard. Features tactile switches, customizable RGB backlighting, and a durable aluminum frame.',
    price: 160.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1618384887924-3366c6c72160?q=80&w=2070&auto=format&fit=crop&v=2',
    seller: 'Timeless Tech',
    keyFeatures: 'Tactile mechanical switches, RGB backlighting, Aluminum frame'
  },
  {
    id: '46',
    name: '4K Webcam',
    description: 'Look your best on video calls with this 4K webcam. Features a high-resolution sensor, autofocus, and a wide-angle lens for crystal-clear video.',
    price: 125.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1629824244280-9988adeb3759?q=80&w=2070&auto=format&fit=crop&v=2',
    seller: 'SoundWave',
    keyFeatures: '4K Ultra HD resolution, Autofocus, Built-in dual microphones'
  },
  // Furniture
  {
    id: '47',
    name: 'Floating Wall Shelves',
    description: 'A set of two minimalist floating wall shelves to display your favorite decor items. Made from solid wood with a modern, clean look.',
    price: 65.00,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1599424361879-880650917639?q=80&w=1964&auto=format&fit=crop&v=2',
    seller: 'Oak & Co.',
    keyFeatures: 'Set of 2, Solid pine wood, Includes mounting hardware'
  },
  {
    id: '48',
    name: 'Upholstered Storage Ottoman',
    description: 'A versatile piece that provides extra seating, a footrest, and hidden storage. Upholstered in a durable fabric with a lift-off lid.',
    price: 150.00,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1965&auto=format&fit=crop&v=2',
    seller: 'Retro Living',
    keyFeatures: 'Ample storage space, Durable fabric, Tufted lid design'
  },
  // Food & Drink
  {
    id: '49',
    name: 'Infused Olive Oil Set',
    description: 'A set of three gourmet olive oils infused with garlic, basil, and chili. Perfect for drizzling, dipping, and cooking.',
    price: 40.00,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1620706857373-23b3471c88c7?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'The Daily Grind',
    keyFeatures: 'Extra virgin olive oil, Set of 3 flavors, Cold-pressed'
  },
  {
    id: '50',
    name: 'Gourmet Pasta Assortment',
    description: 'An assortment of three artisanal pastas made with traditional bronze dies for a perfect texture that holds sauce beautifully.',
    price: 28.00,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1621996346565-e326e22e30b4?q=80&w=2070&auto=format&fit=crop&v=2',
    seller: 'Fiery Foods',
    keyFeatures: 'Bronze-die cut, Made in Italy, Semolina flour'
  },
  // Accessories
  {
    id: '51',
    name: 'Sterling Silver Necklace',
    description: 'A delicate and minimalist sterling silver necklace with a small pendant. A timeless piece for everyday wear.',
    price: 90.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1611652033959-8a52dc085d47?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Elegance Defined',
    keyFeatures: '.925 sterling silver, 18-inch chain, Minimalist design'
  },
  {
    id: '52',
    name: 'Leather Belt',
    description: 'A classic leather belt made from full-grain leather that will last for years and develop a unique patina. Features a solid brass buckle.',
    price: 70.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1620908479203-124b61408ee0?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Artisan Leather',
    keyFeatures: 'Full-grain leather, Solid brass buckle, 1.5-inch width'
  },
  // Original Products
  {
    id: '1',
    name: 'Modern Ceramic Vase',
    description:
      'A sleek and minimalist ceramic vase, perfect for adding a modern touch to any room. Its neutral color complements any decor style, making it a versatile piece for your home.',
    price: 45.0,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1579979218352-601d5a7d61a2?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'CasaDecor',
    keyFeatures: 'Minimalist design, High-quality ceramic, Matte finish',
  },
  {
    id: '15',
    name: 'Scented Soy Candle',
    description: 'A hand-poured soy candle with a calming lavender and vanilla scent. Long-lasting burn time and comes in a stylish amber glass jar.',
    price: 25.00,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1601925698402-a72338b3b5a7?q=80&w=1974&auto=format&fit=crop&v=2',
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
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop&v=2',
    seller: 'Weaver & Loom',
    keyFeatures: '100% natural wool, Handwoven by artisans, Durable and soft',
  },
  {
    id: '2',
    name: 'Linen Blend Jumpsuit',
    description:
      'Stay chic and comfortable in this lightweight linen blend jumpsuit. Featuring a relaxed fit and a waist tie to create a flattering silhouette. Perfect for a day out or a casual evening.',
    price: 95.0,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1594618765275-a8a2189495c3?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Urban Threads',
    keyFeatures: 'Breathable linen blend, Adjustable waist tie, Relaxed fit',
  },
  {
    id: '16',
    name: 'Classic Cotton T-Shirt',
    description: 'A wardrobe staple, this classic t-shirt is made from 100% premium cotton for a soft and comfortable fit. Perfect for layering or wearing on its own.',
    price: 30.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb821?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Basics Co.',
    keyFeatures: '100% premium cotton, Tagless design, Modern fit'
  },
  {
    id: '17',
    name: 'Denim Jacket',
    description: 'A timeless denim jacket that adds a cool, casual layer to any outfit. Made from durable denim with a slightly worn-in look.',
    price: 110.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1604272412238-6b99831e5135?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Urban Threads',
    keyFeatures: 'Durable cotton denim, Classic styling, Metal button closure'
  },
  {
    id: '3',
    name: 'Portable Bluetooth Speaker',
    description:
      'Take your music anywhere with this compact and powerful Bluetooth speaker. It delivers crystal-clear sound, has a 12-hour battery life, and is water-resistant, making it ideal for any adventure.',
    price: 75.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1623998061033-653f585a1532?q=80&w=1974&auto=format&fit=crop&v=2',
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
    image: 'https://images.unsplash.com/photo-1534351658498-8a8c1a4b6da1?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Timeless Tech',
    keyFeatures: 'Automatic page turning, Stainless steel frame, Easy-to-read numbers',
  },
  {
    id: '18',
    name: 'Wireless Charging Pad',
    description: 'Charge your devices without the clutter of cables. This sleek wireless charging pad is compatible with all Qi-enabled smartphones and devices.',
    price: 40.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1614828259288-8426616e5323?q=80&w=2069&auto=format&fit=crop&v=2',
    seller: 'PowerUp',
    keyFeatures: 'Fast charging capable, Qi-certified, Minimalist design'
  },
  {
    id: '7',
    name: 'Ergonomic Office Chair',
    description:
      'Upgrade your workspace with this ergonomic office chair designed for maximum comfort and support. Features adjustable lumbar support, armrests, and a breathable mesh back.',
    price: 250.0,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'WorkSpace Solutions',
    keyFeatures: 'Adjustable lumbar support, Breathable mesh, Smooth-rolling casters',
  },
  {
    id: '25',
    name: 'Solid Oak Side Table',
    description: 'A beautifully crafted side table made from solid oak. Its simple, timeless design makes it a versatile piece for any living room or bedroom.',
    price: 180.00,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1599831223000-e28a2a5301a2?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Oak & Co.',
    keyFeatures: '100% solid oak, Natural oil finish, Minimalist design'
  },
  {
    id: '26',
    name: 'Mid-Century Modern Bookcase',
    description: 'A stylish and functional bookcase with a mid-century modern aesthetic. Features clean lines, tapered legs, and ample shelving for your books and decor.',
    price: 450.00,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1594224456805-e16474328b07?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Retro Living',
    keyFeatures: 'Solid wood construction, Four spacious shelves, Tapered legs'
  },
  {
    id: '8',
    name: 'Gourmet Coffee Bean Set',
    description:
      'Explore a world of flavor with this set of three single-origin gourmet coffee beans. Ethically sourced and roasted to perfection for a superior coffee experience.',
    price: 55.0,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1600880292212-18f1e6265692?q=80&w=1974&auto=format&fit=crop&v=2',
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
    image: 'https://images.unsplash.com/photo-1597374580927-16d4a36f713c?q=80&w=2070&auto=format&fit=crop&v=2',
    seller: 'The Tea Leaf',
    keyFeatures: 'USDA certified organic, 6 unique blends, Caffeine-free options',
  },
  {
    id: '27',
    name: 'Artisanal Chocolate Bars',
    description: 'A set of four small-batch artisanal chocolate bars. Experience unique flavor profiles from around the world, from dark and fruity to rich and nutty.',
    price: 38.00,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1606414212089-7e9b418b7e9b?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Cocoa Crafters',
    keyFeatures: 'Bean-to-bar chocolate, Set of 4, Ethically sourced cocoa'
  },
  {
    id: '9',
    name: 'Luxury Silk Scarf',
    description:
      'A timeless and versatile accessory, this 100% silk scarf features a beautiful, intricate pattern. Adds a touch of elegance to any outfit and feels incredibly soft against the skin.',
    price: 65.0,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1592478415306-4b678a156345?q=80&w=1974&auto=format&fit=crop&v=2',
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
    image: 'https://images.unsplash.com/photo-1613482228336-494a85819a67?q=80&w=2070&auto=format&fit=crop&v=2',
    seller: 'Artisan Leather',
    keyFeatures: 'Full-grain leather, Slim profile, Holds 4-6 cards',
  },
  {
    id: '28',
    name: 'Canvas Tote Bag',
    description: 'A durable and stylish canvas tote bag, perfect for daily use. Spacious enough to carry your laptop, books, and other essentials.',
    price: 42.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1594499468122-8198333215ba?q=80&w=1974&auto=format&fit=crop&v=2',
    seller: 'Everyday Carry',
    keyFeatures: 'Heavy-duty canvas, Interior pocket, Comfortable straps'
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

    
