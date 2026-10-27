'use client';
import * as React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from './button';

export function Pagination({ className, ...props }: React.ComponentProps<'nav'>) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn('mx-auto flex w-full justify-center', className)}
      {...props}
    />
  );
}

export function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      className={cn(
        'inline-flex items-center gap-2 bg-[var(--surface-color)] text-[var(--foreground)] rounded-full p-2.5 shadow-plush-pill',
        className
      )}
      {...props}
    />
  );
}

export function PaginationItem({ className, ...props }: React.ComponentProps<'li'>) {
  return <li className={cn('', className)} {...props} />;
}

export interface PaginationLinkProps extends React.ComponentProps<'button'> {
  isActive?: boolean;
}

export function PaginationLink({
  className,
  isActive,
  children,
  ...props
}: PaginationLinkProps) {
  return (
    <button
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'w-11 h-11 rounded-full text-xs font-bold flex items-center justify-center transition-all select-none',
        isActive
          ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-md scale-105'
          : 'bg-transparent text-[var(--foreground)]/70 hover:bg-[var(--secondary-color)] hover:text-[var(--foreground)]',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function PaginationPrevious({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      className={cn('w-11 h-11 bg-[var(--secondary-color)] hover:bg-[var(--secondary-color)]/80 text-[var(--foreground)]', className)}
      {...props}
    >
      <ChevronLeft className="w-5 h-5" />
    </PaginationLink>
  );
}

export function PaginationNext({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      className={cn('w-11 h-11 bg-stone-950 dark:bg-white text-white dark:text-stone-950 hover:opacity-90 shadow-sm', className)}
      {...props}
    >
      <ChevronRight className="w-5 h-5" />
    </PaginationLink>
  );
}

export function PaginationEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      aria-hidden
      className={cn('flex h-11 w-11 items-center justify-center text-neutral-400', className)}
      {...props}
    >
      <MoreHorizontal className="h-4 w-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
}
