
"use client";

import { getProductById } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';
import React from 'react';

export default function ProductDetailPage({
  params: paramsPromise,
}: {
  params: Promise<{ id: string }>;
}) {
  const params = React.use(paramsPromise);
  const product = getProductById(params.id);
  const { addToCart } = useCart();
  const { toast } = useToast();

  if (!product) {
    notFound();
  }
  
  const handleAddToCart = () => {
    addToCart(product);
    toast({
        title: "Added to Cart",
        description: `"${product.name}" has been added to your cart.`,
    })
  }

  return (
    <div className="mx-auto py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="w-full">
            <Card className="overflow-hidden">
                <Image
                    src={product.image}
                    alt={product.name}
                    width={800}
                    height={800}
                    className="aspect-square w-full object-cover"
                    data-ai-hint={`${product.category.toLowerCase()} ${product.name.split(' ')[0].toLowerCase()}`}
                />
            </Card>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Badge variant="secondary" className="w-fit">{product.category}</Badge>
            <h1 className="font-headline text-3xl md:text-4xl font-bold">
              {product.name}
            </h1>
            <p className="text-muted-foreground">Sold by {product.seller}</p>
          </div>
          
          <p className="text-3xl font-semibold">GH₵{product.price.toFixed(2)}</p>
          
          <Card>
            <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2 font-headline">Description</h3>
                <p className="text-foreground/80">
                {product.description}
                </p>
            </CardContent>
          </Card>

           <Card>
            <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2 font-headline">Key Features</h3>
                <ul className="list-disc list-inside space-y-1 text-foreground/80">
                    {product.keyFeatures.split(',').map(feature => (
                        <li key={feature.trim()}>{feature.trim()}</li>
                    ))}
                </ul>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button size="lg" className="flex-1" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="flex-1" asChild>
                <Link href="/">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back to Home
                </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
