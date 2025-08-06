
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
    image: 'https://images.unsplash.com/photo-1578994323793-2a73b0f5b1ec?q=80&w=1974&auto=format&fit=crop',
    seller: 'CasaDecor',
    keyFeatures: 'Minimalist design, High-quality ceramic, Matte finish',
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
    id: '15',
    name: 'Scented Soy Candle',
    description: 'A hand-poured soy candle with a calming lavender and vanilla scent. Long-lasting burn time and comes in a stylish amber glass jar.',
    price: 25.00,
    category: 'Home Goods',
    image: 'https://images.unsplash.com/photo-1594030650893-013b86a8936a?q=80&w=1974&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop',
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
  // Books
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
    id: '19',
    name: 'Sourdough Baking Guide',
    description: 'A comprehensive guide to baking delicious sourdough bread at home. Includes step-by-step instructions, recipes, and troubleshooting tips.',
    price: 24.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1593452449822-a581d8985d82?q=80&w=1974&auto=format&fit=crop',
    seller: 'The Book Nook',
    keyFeatures: 'Beginner-friendly, Beautiful photography, 10+ recipes'
  },
  {
    id: '20',
    name: 'A Collection of Short Stories',
    description: 'A curated collection of captivating short stories from award-winning authors. A perfect companion for a quiet afternoon.',
    price: 16.00,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2106&auto=format&fit=crop',
    seller: 'Literary Finds',
    keyFeatures: 'Paperback, Diverse genres, Critically acclaimed'
  },
  // Art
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
    id: '21',
    name: 'Botanical Illustration Set',
    description: 'A set of three beautiful botanical illustrations, perfect for creating a gallery wall. Printed on high-quality archival paper.',
    price: 75.00,
    category: 'Art',
    image: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?q=80&w=1974&auto=format&fit=crop',
    seller: 'Nature Prints',
    keyFeatures: 'Set of 3 prints, Archival quality, Vintage style'
  },
  {
    id: '22',
    name: 'Cityscape Linocut Print',
    description: 'A striking hand-carved and hand-printed linocut of a city skyline. Each print is a unique piece of art, signed by the artist.',
    price: 60.00,
    category: 'Art',
    image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?q=80&w=1974&auto=format&fit=crop',
    seller: 'Urban Impressions',
    keyFeatures: 'Original linocut, Limited edition, Signed by artist'
  },
  // Stationery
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
    id: '23',
    name: 'Fountain Pen',
    description: 'Experience the joy of writing with a classic fountain pen. Features a smooth-writing nib and a comfortable grip. Comes with a bottle of black ink.',
    price: 55.00,
    category: 'Stationery',
    image: 'https://images.unsplash.com/photo-1586074299923-5d6e2af3f883?q=80&w=1974&auto=format&fit=crop',
    seller: 'The Writing Desk',
    keyFeatures: 'Stainless steel nib, Refillable converter, Balanced weight'
  },
  {
    id: '24',
    name: 'Wax Seal Stamp Kit',
    description: 'Add a touch of vintage elegance to your letters and crafts with this wax seal kit. Includes a brass stamp, handle, and three sticks of sealing wax.',
    price: 35.00,
    category: 'Stationery',
    image: 'https://images.unsplash.com/photo-1621511252103-faa991a0c7c3?q=80&w=2070&auto=format&fit=crop',
    seller: 'The Paperie',
    keyFeatures: 'Customizable stamp, Includes wax beads, Perfect for invitations'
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
  // Gardening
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
    id: '29',
    name: 'Indoor Herb Garden Kit',
    description: 'Grow your own fresh herbs right on your windowsill. This kit includes everything you need to start an indoor herb garden, including seeds for basil, mint, and parsley.',
    price: 34.00,
    category: 'Gardening',
    image: 'https://images.unsplash.com/photo-1592205973038-4e893952a208?q=80&w=2012&auto=format&fit=crop',
    seller: 'Green Thumb',
    keyFeatures: 'Self-watering pots, Organic seeds, Compact size'
  },
  {
    id: '30',
    name: 'Gardening Tool Set',
    description: 'A high-quality three-piece gardening tool set, including a trowel, transplanter, and cultivator. Made with durable stainless steel and comfortable wooden handles.',
    price: 48.00,
    category: 'Gardening',
    image: 'https://images.unsplash.com/photo-1554988363-24b5453323a7?q=80&w=2070&auto=format&fit=crop',
    seller: 'Garden Gear',
    keyFeatures: 'Stainless steel heads, Ergonomic wood handles, Rust-resistant'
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
