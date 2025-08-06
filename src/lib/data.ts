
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
    image: 'https://images.unsplash.com/photo-1617462243993-9154a3a22554?q=80&w=2070&auto=format&fit=crop',
    seller: 'CasaDecor',
    keyFeatures: 'Cotton-linen blend, Zipper closure, Hypoallergenic fill'
  },
   {
    id: '15',
    name: 'Scented Soy Candle',
    description: 'A hand-poured soy candle with a calming lavender and vanilla scent. Long-lasting burn time and comes in a stylish amber glass jar.',
    price: 25.00,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1594035932219-4c125d576c49?q=80&w=1974&auto=format&fit=crop',
    seller: 'The Glow Co.',
    keyFeatures: 'Natural soy wax, 40+ hour burn time, Essential oil fragrance'
  },
  // Apparel
  {
    id: '43',
    name: 'Cashmere Blend Sweater',
    description: 'A luxuriously soft cashmere blend sweater that provides warmth without the bulk. A timeless piece for any wardrobe.',
    price: 180.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1616258417208-e02425b5d1e0?q=80&w=1964&auto=format&fit=crop',
    seller: 'Urban Threads',
    keyFeatures: 'Cashmere & merino wool, Crew neck, Ribbed cuffs & hem'
  },
  {
    id: '2',
    name: 'Linen Blend Jumpsuit',
    description:
      'Stay chic and comfortable in this lightweight linen blend jumpsuit. Featuring a relaxed fit and a waist tie to create a flattering silhouette. Perfect for a day out or a casual evening.',
    price: 95.0,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1594618765275-a8a2189495c3?q=80&w=1974&auto=format&fit=crop',
    seller: 'Urban Threads',
    keyFeatures: 'Breathable linen blend, Adjustable waist tie, Relaxed fit',
  },
  // Electronics
  {
    id: '45',
    name: 'Mechanical Keyboard',
    description: 'Experience a superior typing feel with this mechanical keyboard. Features tactile switches, customizable RGB backlighting, and a durable aluminum frame.',
    price: 160.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1618384887924-3366c6c72160?q=80&w=2070&auto=format&fit=crop',
    seller: 'Timeless Tech',
    keyFeatures: 'Tactile mechanical switches, RGB backlighting, Aluminum frame'
  },
  {
    id: '3',
    name: 'Portable Bluetooth Speaker',
    description:
      'Take your music anywhere with this compact and powerful Bluetooth speaker. It delivers crystal-clear sound, has a 12-hour battery life, and is water-resistant, making it ideal for any adventure.',
    price: 75.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1589100248433-2835f8e43485?q=80&w=2070&auto=format&fit=crop',
    seller: 'SoundWave',
    keyFeatures: '12-hour battery, IPX7 water-resistant, Compact design',
  },
  // Furniture
  {
    id: '47',
    name: 'Floating Wall Shelves',
    description: 'A set of two minimalist floating wall shelves to display your favorite decor items. Made from solid wood with a modern, clean look.',
    price: 65.00,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1542128962-9d5ec7f48827?q=80&w=1964&auto=format&fit=crop',
    seller: 'Oak & Co.',
    keyFeatures: 'Set of 2, Solid pine wood, Includes mounting hardware'
  },
  {
    id: '7',
    name: 'Ergonomic Office Chair',
    description:
      'Upgrade your workspace with this ergonomic office chair designed for maximum comfort and support. Features adjustable lumbar support, armrests, and a breathable mesh back.',
    price: 250.0,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1974&auto=format&fit=crop',
    seller: 'WorkSpace Solutions',
    keyFeatures: 'Adjustable lumbar support, Breathable mesh, Smooth-rolling casters',
  },
  // Food & Drink
  {
    id: '49',
    name: 'Infused Olive Oil Set',
    description: 'A set of three gourmet olive oils infused with garlic, basil, and chili. Perfect for drizzling, dipping, and cooking.',
    price: 40.00,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1645044671447-2338fbb2f8a8?q=80&w=1974&auto=format&fit=crop',
    seller: 'The Daily Grind',
    keyFeatures: 'Extra virgin olive oil, Set of 3 flavors, Cold-pressed'
  },
  {
    id: '8',
    name: 'Gourmet Coffee Bean Set',
    description:
      'Explore a world of flavor with this set of three single-origin gourmet coffee beans. Ethically sourced and roasted to perfection for a superior coffee experience.',
    price: 55.0,
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1551882232-e42a033e0836?q=80&w=2070&auto=format&fit=crop',
    seller: 'The Daily Grind',
    keyFeatures: '3 single-origin varieties, Whole bean, Ethically sourced',
  },
  // Accessories
  {
    id: '51',
    name: 'Sterling Silver Necklace',
    description: 'A delicate and minimalist sterling silver necklace with a small pendant. A timeless piece for everyday wear.',
    price: 90.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1611652033959-8a52dc085d47?q=80&w=1974&auto=format&fit=crop',
    seller: 'Elegance Defined',
    keyFeatures: '.925 sterling silver, 18-inch chain, Minimalist design'
  },
   {
    id: '13',
    name: 'Minimalist Leather Wallet',
    description:
      'A slim and sophisticated wallet designed to carry your essentials without the bulk. Handcrafted from full-grain leather that will develop a beautiful patina over time.',
    price: 58.0,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1613482228336-494a85819a67?q=80&w=2070&auto=format&fit=crop',
    seller: 'Artisan Leather',
    keyFeatures: 'Full-grain leather, Slim profile, Holds 4-6 cards',
  },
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

    
