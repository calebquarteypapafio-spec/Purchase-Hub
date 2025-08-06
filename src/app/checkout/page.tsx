
"use client";

import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const router = useRouter();
  const { toast } = useToast();

  if (cartItems.length === 0) {
    // Redirect to home if cart is empty, maybe show a message first
    // For now, simple redirect
    if (typeof window !== "undefined") {
        router.push("/");
    }
    return null; // or a loading indicator
  }

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const handlePlaceOrder = (event: React.FormEvent) => {
    event.preventDefault();
    // In a real app, you'd process payment here.
    // For now, we'll just simulate a successful order.
    
    toast({
        title: "Order Placed!",
        description: "Thank you for your purchase. We've received your order.",
    });

    clearCart();
    router.push('/');
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6 font-headline">Checkout</h1>
       <form onSubmit={handlePlaceOrder} className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Shipping Information</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                    <div className="grid md:grid-cols-2 gap-4">
                         <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input id="email" type="email" required />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="address">Street Address</Label>
                        <Input id="address" required />
                    </div>
                     <div className="grid md:grid-cols-3 gap-4">
                         <div className="space-y-2">
                            <Label htmlFor="city">City</Label>
                            <Input id="city" required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="state">Region</Label>
                            <Input id="state" required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="zip">Postal Code</Label>
                            <Input id="zip" required />
                        </div>
                    </div>
                </CardContent>
            </Card>
          </div>
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Your Order</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="space-y-3">
                    {cartItems.map(item => (
                        <div key={item.product.id} className="flex items-center justify-between gap-4 text-sm">
                            <div className="flex items-center gap-2">
                                <Image src={item.product.image} alt={item.product.name} width={40} height={40} className="rounded-md" />
                                <div>
                                    <p className="font-medium">{item.product.name}</p>
                                    <p className="text-muted-foreground">Qty: {item.quantity}</p>
                                </div>
                            </div>
                            <span className="font-medium">GH₵{(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                </div>
                 <div className="border-t pt-4 grid gap-2">
                    <div className="flex justify-between text-sm">
                        <span>Subtotal</span>
                        <span>GH₵{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                        <span>Total</span>
                        <span>GH₵{subtotal.toFixed(2)}</span>
                    </div>
                </div>
                <Button type="submit" size="lg" className="w-full mt-4">
                  Place Order
                </Button>
              </CardContent>
            </Card>
          </div>
        </form>
    </div>
  );
}
