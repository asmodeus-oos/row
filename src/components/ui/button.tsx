'use client';
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-xs font-bold transition-all duration-200 outline-none select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40',
  {
    variants: {
      variant: {
        default:
          'bg-stone-950 dark:bg-white text-white dark:text-stone-950 hover:opacity-90 font-extrabold shadow-md',
        secondary:
          'bg-[var(--secondary-color)] text-[var(--foreground)] hover:bg-[var(--secondary-color)]/80 shadow-inner',
        outline:
          'bg-[var(--surface-color)] text-[var(--foreground)] shadow-sm hover:bg-[var(--secondary-color)]',
        ghost:
          'bg-transparent text-[var(--foreground)]/80 hover:bg-[var(--secondary-color)] hover:text-[var(--foreground)]',
        inset:
          'bg-[var(--secondary-color)] text-[var(--foreground)] hover:opacity-80 shadow-inner',
        warning:
          'bg-stone-500/20 text-stone-700 dark:text-stone-300 hover:bg-stone-500/30',
        'warning-solid':
          'bg-stone-800 text-white hover:bg-stone-900 shadow-plush-subtle',
        destructive:
          'bg-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-500/30',
        'destructive-solid':
          'bg-red-600 text-white hover:bg-red-700 shadow-plush-subtle',
        success:
          'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/30',
        info:
          'bg-[var(--secondary-color)] text-[var(--foreground)] hover:bg-[var(--secondary-color)]/80',
        gold:
          'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-plush-pill hover:opacity-90',
        link:
          'text-neutral-900 underline-offset-4 hover:underline p-0 h-auto font-semibold',
      },
      size: {
        default: 'h-12 px-7 text-xs',
        sm: 'h-10 px-5 text-xs',
        lg: 'h-14 px-8 text-sm',
        xl: 'h-16 px-10 text-base',
        icon: 'w-12 h-12 p-0 rounded-full shrink-0',
        'icon-sm': 'w-10 h-10 p-0 rounded-full shrink-0',
        'icon-lg': 'w-14 h-14 p-0 rounded-full shrink-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {isLoading && (
          <svg
            className="w-4 h-4 animate-m3-wavy-spin shrink-0"
            viewBox="0 0 50 50"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <path
              d="M25,6 C29,10 33,8 37,13 C41,17 39,22 43,26 C39,30 41,35 37,39 C33,43 29,41 25,46 C21,41 17,43 13,39 C9,35 11,30 7,26 C11,22 9,17 13,13 C17,8 21,10 25,6 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
