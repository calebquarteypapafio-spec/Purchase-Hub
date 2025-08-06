import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="mx-auto py-8">
      <div className="flex flex-col items-center text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 font-headline">About Purchase Hub</h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          We believe in the power of connection. Purchase Hub was founded on the simple idea that anyone should be able to share their creations with the world. We provide a platform for independent sellers and creators to reach a global audience, and for buyers to discover unique, handcrafted, and innovative products.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div>
          <h2 className="text-3xl font-bold mb-4 font-headline text-center">Our Mission</h2>
          <p className="text-muted-foreground mb-4 text-center">
            Our mission is to empower small businesses and independent creators by providing the tools and platform they need to thrive. We are committed to fostering a vibrant and diverse marketplace where creativity and entrepreneurship can flourish. We handle the logistics so our sellers can focus on what they do best: creating.
          </p>
          <p className="text-muted-foreground text-center">
            For our customers, we strive to offer a curated selection of high-quality goods that you can't find anywhere else. Every purchase on Purchase Hub supports a small business or an independent artist.
          </p>
        </div>
      </div>
    </div>
  );
}
