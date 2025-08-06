
import { cn } from '@/lib/utils';
import { ShoppingCart } from 'lucide-react';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('relative inline-block', className)}>
      <ShoppingCart className="h-full w-full" />
    </div>
  );
}
