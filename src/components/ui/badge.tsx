'use client';
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors select-none',
  {
    variants: {
      variant: {
        default:
          'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-sm',
        secondary:
          'bg-[var(--secondary-color)] text-[var(--foreground)]',
        stone:
          'bg-[var(--secondary-color)]/80 text-[var(--foreground)]',
        outline:
          'bg-[var(--surface-color)] text-[var(--foreground)] border border-[var(--foreground)]/10 shadow-sm',
        destructive:
          'bg-red-500/15 text-red-600 dark:text-red-400',
        warning:
          'bg-stone-500/15 text-stone-700 dark:text-stone-300',
        success:
          'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
        gold:
          'bg-[var(--secondary-color)] text-[var(--foreground)] ring-1 ring-[var(--foreground)]/20',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
