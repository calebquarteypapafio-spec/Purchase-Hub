import type { Product } from '@/types';

let products: Product[] = [
  {
    id: '1',
    name: 'Classic Leather Watch',
    description:
      "A timeless piece that combines classic design with modern functionality. Perfect for any occasion, this watch features a genuine leather strap and a durable stainless steel case. It's water-resistant and built to last.",
    price: 150.0,
    category: 'Accessories',
    image: 'https://placehold.co/600x400.png',
    seller: 'Timeless Co.',
    keyFeatures: 'Genuine leather, Stainless steel case, Water-resistant',
  },
  {
    id: '2',
    name: 'Wireless Bluetooth Headphones',
    description:
      'Immerse yourself in high-fidelity sound with these wireless Bluetooth headphones. Enjoy up to 20 hours of playtime on a single charge. The ergonomic design ensures comfort for all-day listening.',
    price: 99.99,
    category: 'Electronics',
    image: 'https://placehold.co/600x400.png',
    seller: 'SoundWave',
    keyFeatures: '20-hour battery, High-fidelity sound, Ergonomic design',
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    description:
      'Experience ultimate comfort with our 100% organic cotton t-shirt. Soft, breathable, and eco-friendly, this t-shirt is a must-have for your wardrobe. Available in various colors.',
    price: 25.0,
    category: 'Apparel',
    image: 'https://placehold.co/600x400.png',
    seller: 'EcoThreads',
    keyFeatures: '100% organic cotton, Breathable fabric, Eco-friendly',
  },
  {
    id: '4',
    name: 'Modern Ceramic Vase',
    description:
      'Add a touch of elegance to your home with this modern ceramic vase. Its minimalist design complements any decor. Ideal for fresh flowers or as a standalone decorative piece.',
    price: 45.5,
    category: 'Home Goods',
    image: 'https://placehold.co/600x400.png',
    seller: 'Modern Home',
    keyFeatures: 'Minimalist design, High-quality ceramic, Versatile',
  },
  {
    id: '5',
    name: 'Professional Chef Knife',
    description:
      "A high-carbon stainless steel blade makes this chef knife incredibly sharp and durable. The ergonomic handle provides a comfortable and secure grip, making it a perfect tool for any kitchen enthusiast.",
    price: 75.0,
    category: 'Kitchen',
    image: 'https://placehold.co/600x400.png',
    seller: 'KitchenPro',
    keyFeatures: 'High-carbon steel, Ergonomic handle, Ultra-sharp',
  },
  {
    id: '6',
    name: 'Leather Messenger Bag',
    description:
      'Carry your essentials in style with this handcrafted leather messenger bag. It features multiple compartments, including a padded laptop sleeve, making it perfect for work or travel.',
    price: 120.0,
    category: 'Accessories',
    image: 'https://placehold.co/600x400.png',
    seller: 'Artisan Bags',
    keyFeatures: 'Handcrafted leather, Padded laptop sleeve, Multiple compartments',
  },
    {
    id: '7',
    name: 'Smart Fitness Tracker',
    description:
      "Monitor your health and fitness goals with this sleek smart tracker. It tracks steps, heart rate, sleep patterns, and more. Syncs with your smartphone for notifications and data analysis.",
    price: 59.99,
    category: 'Electronics',
    image: 'https://placehold.co/600x400.png',
    seller: 'FitTech',
    keyFeatures: 'Heart rate monitor, Sleep tracking, Smartphone notifications',
  },
  {
    id: '8',
    name: 'Cozy Wool Blanket',
    description:
      "Stay warm and cozy with this luxurious wool blanket. Made from 100% pure merino wool, it's incredibly soft and perfect for chilly evenings. A beautiful addition to any living room or bedroom.",
    price: 85.0,
    category: 'Home Goods',
    image: 'https://placehold.co/600x400.png',
    seller: 'Cozy Living',
    keyFeatures: '100% merino wool, Ultra-soft texture, Large size',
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
export const updateProduct = (id: string, productData: Partial<Product>) => {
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
  return { success: false };
};
