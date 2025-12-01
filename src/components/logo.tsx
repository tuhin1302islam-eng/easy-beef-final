import Link from 'next/link';
import { CookingPot } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 font-semibold", className)}>
      <CookingPot className="h-6 w-6 text-primary" />
      <span>Easy Beef</span>
    </Link>
  );
}
