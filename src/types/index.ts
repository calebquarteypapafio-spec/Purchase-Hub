
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string; // Can be a URL or a Base64 Data URI
  seller: string;
  keyFeatures: string;
};

export type Activity = {
  id: string;
  productName: string;
  user: string;
  status: 'shipped' | 'delivered' | 'processing' | 'cancelled';
  timestamp: string;
};

export type User = {
    id: string;
    name: string;
    email: string;
}
