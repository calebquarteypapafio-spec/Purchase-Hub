import { NextResponse } from 'next/server';
import type { Activity } from '@/types';

const productNames = [
  'Leather Watch',
  'BT Headphones',
  'Cotton T-Shirt',
  'Ceramic Vase',
  'Chef Knife',
  'Messenger Bag',
  'Fitness Tracker',
  'Wool Blanket',
];
const users = ['Alex', 'Beth', 'Charlie', 'Diana', 'Ethan', 'Fiona'];
const statuses: Activity['status'][] = ['shipped', 'delivered', 'processing', 'cancelled'];

const generateRandomActivity = (): Activity => {
  return {
    id: crypto.randomUUID(),
    productName: productNames[Math.floor(Math.random() * productNames.length)],
    user: users[Math.floor(Math.random() * users.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    timestamp: new Date().toISOString(),
  };
};

export async function GET() {
  const activities: Activity[] = Array.from({ length: 5 }, generateRandomActivity);
  return NextResponse.json(activities);
}
