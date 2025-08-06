import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

export default function RegisterForm() {
  return (
    <form className="space-y-6" action="#" method="POST">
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
