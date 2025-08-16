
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
    description: 'A stunning ceramic vase with a minimalist design, perfect for any modern home. Its sleek and elegant form complements any floral arrangement.',
    price: 45.00,
    category: 'Home Goods',
    image: 'https://placehold.co/600x400.png',
    seller: 'CasaDecor',
    keyFeatures: 'Minimalist design, High-quality ceramic, Matte finish'
  },
  {
    id: '15',
    name: 'Scented Soy Candle',
    description: 'A hand-poured soy candle with a calming lavender and vanilla scent. Long-lasting burn time and comes in a stylish amber glass jar.',
    price: 25.00,
    category: 'Home Goods',
    image: 'https://placehold.co/600x400.png',
    seller: 'The Glow Co.',
    keyFeatures: 'Natural soy wax, 40+ hour burn time, Essential oil fragrance'
  },
  // Apparel
  {
    id: '2',
    name: 'Linen Blend Jumpsuit',
    description:
      'Stay chic and comfortable in this lightweight linen blend jumpsuit. Featuring a relaxed fit and a waist tie to create a flattering silhouette. Perfect for a day out or a casual evening.',
    price: 95.0,
    category: 'Apparel',
    image: 'https://placehold.co/600x400.png',
    seller: 'Urban Threads',
    keyFeatures: 'Breathable linen blend, Adjustable waist tie, Relaxed fit',
  },
  {
    id: '10',
    name: 'Classic Denim Jacket',
    description: 'A timeless denim jacket that adds a touch of cool to any outfit. Made from durable, high-quality cotton, it features a classic fit and button-front closure.',
    price: 110.0,
    category: 'Apparel',
    image: 'https://placehold.co/600x400.png',
    seller: 'Urban Threads',
    keyFeatures: '100% cotton, Classic fit, Branded metal buttons'
  },
  // Electronics
  {
    id: '3',
    name: 'Portable Bluetooth Speaker',
    description:
      'Take your music anywhere with this compact and powerful Bluetooth speaker. It delivers crystal-clear sound, has a 12-hour battery life, and is water-resistant, making it ideal for any adventure.',
    price: 75.99,
    category: 'Electronics',
    image: 'https://placehold.co/600x400.png',
    seller: 'SoundWave',
    keyFeatures: '12-hour battery, IPX7 water-resistant, Compact design',
  },
  {
    id: '11',
    name: 'Wireless Charging Pad',
    description: 'Declutter your space with this sleek wireless charging pad. Compatible with all Qi-enabled devices, it offers fast and efficient charging without the cables.',
    price: 49.99,
    category: 'Electronics',
    image: 'https://placehold.co/600x400.png',
    seller: 'Timeless Tech',
    keyFeatures: 'Qi-compatible, Fast charging, Anti-slip surface'
  },
  // Furniture
  {
    id: '4',
    name: 'Mid-Century Modern Armchair',
    description: 'Add a touch of retro style to your living room with this comfortable and stylish mid-century modern armchair. Upholstered in a durable fabric with solid wood legs.',
    price: 350.0,
    category: 'Furniture',
    image: 'https://placehold.co/600x400.png',
    seller: 'Oak & Co.',
    keyFeatures: 'Solid wood frame, High-density foam, Durable fabric'
  },
  {
    id: '7',
    name: 'Ergonomic Office Chair',
    description:
      'Upgrade your workspace with this ergonomic office chair designed for maximum comfort and support. Features adjustable lumbar support, armrests, and a breathable mesh back.',
    price: 250.0,
    category: 'Furniture',
    image: 'https://placehold.co/600x400.png',
    seller: 'WorkSpace Solutions',
    keyFeatures: 'Adjustable lumbar support, Breathable mesh, Smooth-rolling casters',
  },
  // Food & Drink
  {
    id: '5',
    name: 'Artisanal Chocolate Bar Set',
    description:
      'Indulge in this set of three handcrafted artisanal chocolate bars. Made with ethically sourced cacao and unique flavor combinations for a truly decadent experience.',
    price: 28.5,
    category: 'Food & Drink',
    image: 'https://placehold.co/600x400.png',
    seller: 'Cocoa Crafters',
    keyFeatures: 'Set of 3 bars, Fair-trade cacao, Unique flavors',
  },
  {
    id: '8',
    name: 'Gourmet Coffee Bean Set',
    description:
      'Explore a world of flavor with this set of three single-origin gourmet coffee beans. Ethically sourced and roasted to perfection for a superior coffee experience.',
    price: 55.0,
    category: 'Food & Drink',
    image: 'https://placehold.co/600x400.png',
    seller: 'The Daily Grind',
    keyFeatures: '3 single-origin varieties, Whole bean, Ethically sourced',
  },
  // Accessories
  {
    id: '6',
    name: 'Handcrafted Leather Tote Bag',
    description: 'A beautifully crafted leather tote bag that combines style and functionality. Spacious enough for your daily essentials, with a timeless design that never goes out of fashion.',
    price: 220.0,
    category: 'Accessories',
    image: 'https://placehold.co/600x400.png',
    seller: 'Artisan Leather',
    keyFeatures: 'Full-grain leather, Interior pockets, Magnetic closure'
  },
   {
    id: '13',
    name: 'Minimalist Leather Wallet',
    description:
      'A slim and sophisticated wallet designed to carry your essentials without the bulk. Handcrafted from full-grain leather that will develop a beautiful patina over time.',
    price: 58.0,
    category: 'Accessories',
    image: 'https://placehold.co/600x400.png',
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
