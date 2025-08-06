
import { cn } from '@/lib/utils';
import { ShoppingBag, Circle } from 'lucide-react';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('relative inline-block', className)}>
      <ShoppingBag className="h-full w-full" />
      <Circle className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] h-1/2 w-1/2" />
    </div>
  );
}
