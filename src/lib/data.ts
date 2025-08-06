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
    name: 'Classic Leather Watch',
    description:
      "A timeless piece that combines classic design with modern functionality. Perfect for any occasion, this watch features a genuine leather strap and a durable stainless steel case. It's water-resistant and built to last.",
    price: 150.0,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1980&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1579588628012-25eac4151a69?q=80&w=1974&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1614208695029-a1a7b4923762?q=80&w=2070&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=2070&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1544890211-36a4a462e245?q=80&w=2070&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1580301354681-39e7225a8641?q=80&w=1964&auto=format&fit=crop',
    seller: 'Cozy Living',
    keyFeatures: '100% merino wool, Ultra-soft texture, Large size',
  },
  {
    id: '9',
    name: '4K Camera Drone',
    description: 'Capture stunning aerial footage with this 4K camera drone. Easy to fly with intelligent flight modes and a 30-minute flight time.',
    price: 499.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527977966376-18a4750f2db8?q=80&w=2070&auto=format&fit=crop',
    seller: 'AeroTech',
    keyFeatures: '4K video, 30-min flight time, GPS-assisted flight',
  },
  {
    id: '10',
    name: 'Smart Home Speaker',
    description: 'A voice-controlled smart speaker with a rich, room-filling sound. Ask it questions, play music, and control your smart home devices.',
    price: 89.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1518444065439-e933c06ce9ce?q=80&w=1974&auto=format&fit=crop',
    seller: 'ConnectHome',
    keyFeatures: 'Voice assistant, 360-degree sound, Smart home integration',
  },
  {
    id: '11',
    name: 'Portable Projector',
    description: 'Turn any wall into a movie screen with this compact and portable projector. Supports 1080p resolution and has built-in speakers for a complete cinematic experience on the go.',
    price: 250.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=2070&auto=format&fit=crop',
    seller: 'ViewMagic',
    keyFeatures: '1080p resolution, Built-in speakers, 150-inch display',
  },
  {
    id: '12',
    name: 'Minimalist Wristwatch',
    description: 'A sleek and modern wristwatch with a minimalist face and a comfortable silicone strap. Water-resistant and perfect for everyday wear.',
    price: 75.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1594576722539-a71956a23cb7?q=80&w=1974&auto=format&fit=crop',
    seller: 'Modern Time',
    keyFeatures: 'Minimalist design, Silicone strap, Water-resistant',
  },
  {
    id: '13',
    name: 'Canvas Tote Bag',
    description: 'A durable and stylish canvas tote bag, perfect for carrying your daily essentials. Features a spacious main compartment and an internal pocket for smaller items.',
    price: 35.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2070&auto=format&fit=crop',
    seller: 'Urban Carry',
    keyFeatures: 'Durable canvas, Spacious interior, Internal pocket',
  },
  {
    id: '14',
    name: 'Silk Scarf',
    description: 'A luxurious and elegant silk scarf, featuring a vibrant, artistic print. Can be worn in multiple ways to accessorize any outfit.',
    price: 55.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=1935&auto=format&fit=crop',
    seller: 'ElegantWear',
    keyFeatures: '100% pure silk, Vibrant print, Versatile styling',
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
