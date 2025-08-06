"use client";

import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export default function RegisterForm() {
    const { register } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    const [error, setError] = useState('');


  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email.toLowerCase().endsWith('@gmail.com')) {
      setError('Please provide a valid Gmail address.');
      return;
    }

    const result = register({ name, email, password });

    if (result.success) {
        toast({ title: "Account Created", description: "You have been successfully registered." });
        router.push('/');
    } else {
        setError(result.message || "An unknown error occurred.");
    }
  };


  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
        {error && (
            <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
            {error}
            </div>
        )}
      <div>
        <Label htmlFor="name">Full name</Label>
        <div className="mt-1">
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
          />
        </div>
      </div>
      <div>
        <Label htmlFor="email">Email address</Label>
        <div className="mt-1">
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="user@gmail.com"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="password">Password</Label>
        <div className="mt-1">
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
          />
        </div>
      </div>
      
       <div className="flex items-center justify-between">
        <div className="text-sm">
          <Link href="/login" className="font-medium text-primary hover:text-primary/90">
            Already have an account? Sign in
          </Link>
        </div>
      </div>

      <div>
        <Button type="submit" className="w-full">
          Create account
        </Button>
      </div>
    </form>
  );
}
