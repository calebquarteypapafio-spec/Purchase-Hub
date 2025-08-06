
import type { Product } from '@/types';

//
// To use your own product images, replace the `image` URLs below.
//
// For example, you can add your images to the `public/` folder
// and then reference them like this: `image: '/your-image-name.jpg'`
//
let products: Product[] = [
  {
    id: '1',
    name: 'Modern Ceramic Vase',
    description:
      'A sleek and minimalist ceramic vase, perfect for adding a modern touch to any room. Its neutral color complements any decor style, making it a versatile piece for your home.',
    price: 45.0,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1578994323793-2a73b0f5b1ec?q=80&w=1974&auto=format&fit=crop',
    seller: 'CasaDecor',
    keyFeatures: 'Minimalist design, High-quality ceramic, Matte finish',
  },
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
    id: '4',
    name: 'The Art of Stillness',
    description:
      'A compelling book that explores the unexpected adventure of staying put. This is a must-read for anyone looking to find peace and perspective in a constantly moving world.',
    price: 18.5,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1974&auto=format&fit=crop',
    seller: 'Page Turners',
    keyFeatures: 'Hardcover edition, Thought-provoking content, Bestseller',
  },
  {
    id: '5',
    name: 'Abstract Canvas Print',
    description:
      "Add a splash of color and modern art to your walls with this vibrant abstract canvas print. The high-quality print captures the original artwork's texture and dynamism.",
    price: 130.0,
    category: 'Art',
    image: 'https://images.unsplash.com/photo-1552591322-a9f8dd5477a3?q=80&w=1964&auto=format&fit=crop',
    seller: 'Modern Art Co.',
    keyFeatures: 'Museum-quality canvas, Fade-resistant inks, Ready to hang',
  },
  {
    id: '6',
    name: 'Premium Leather Journal',
    description:
      'A beautiful journal for your thoughts, dreams, and plans. Bound in genuine leather with high-quality, acid-free paper that is a joy to write on.',
    price: 40.0,
    category: 'Stationery',
    image: 'https://images.unsplash.com/photo-1516414447565-7146e402585b?q=80&w=2070&auto=format&fit=crop',
    seller: 'The Paperie',
    keyFeatures: 'Genuine leather cover, 200 lined pages, Lay-flat binding',
  },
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
    id: '10',
    name: 'Desktop Bonsai Tree Kit',
    description:
      'Bring tranquility to your desk or home with this all-in-one bonsai tree kit. It includes everything you need to grow and cultivate your own miniature tree, a perfect hobby for mindfulness.',
    price: 38.0,
    category: 'Gardening',
    image: 'https://images.unsplash.com/photo-1579222784039-4ab5a1b3f81e?q=80&w=1974&auto=format&fit=crop',
    seller: 'Zen Garden',
    keyFeatures: 'Complete starter kit, Japanese Juniper seeds, Ceramic pot included',
  },
  {
    id: '11',
    name: 'Handwoven Wool Rug',
    description:
      'Warm up your living space with this beautiful handwoven wool rug. The intricate geometric pattern and rich texture add character and comfort to any room.',
    price: 350.0,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1563461661640-453db5449944?q=80&w=1974&auto=format&fit=crop',
    seller: 'Weaver & Loom',
    keyFeatures: '100% natural wool, Handwoven by artisans, Durable and soft',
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
