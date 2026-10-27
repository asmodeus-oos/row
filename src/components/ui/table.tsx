'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export const Table = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div className="w-full overflow-x-auto bg-[#F4F4F6] p-6 sm:p-8 rounded-[36px] shadow-inner">
    <div
      ref={ref}
      role="table"
      className={cn('w-full text-left text-xs min-w-[580px] space-y-3', className)}
      {...props}
    />
  </div>
));
Table.displayName = 'Table';

export const TableHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="rowgroup"
    className={cn('px-6 pb-2 text-neutral-400 font-bold uppercase tracking-wider text-[11px]', className)}
    {...props}
  />
));
TableHeader.displayName = 'TableHeader';

export const TableBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} role="rowgroup" className={cn('space-y-3', className)} {...props} />
));
TableBody.displayName = 'TableBody';

export const TableRow = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="row"
    className={cn(
      'bg-[var(--surface-color)] rounded-full px-6 sm:px-8 py-4 sm:py-5 shadow-plush-pill flex items-center justify-between gap-4 transition-all duration-200 hover:scale-[1.008] text-[var(--foreground)]',
      className
    )}
    {...props}
  />
));
TableRow.displayName = 'TableRow';

export const TableHead = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="columnheader"
    className={cn('font-bold text-[var(--foreground-muted)] uppercase tracking-wider', className)}
    {...props}
  />
));
TableHead.displayName = 'TableHead';

export const TableCell = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="cell"
    className={cn('font-medium text-[var(--foreground)]/80 flex items-center gap-3', className)}
    {...props}
  />
));
TableCell.displayName = 'TableCell';

export const TableArtisanImage = React.forwardRef<
  HTMLDivElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>(({ className, src, alt = '', ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'w-14 h-14 rounded-full bg-[#E5E3DF] overflow-hidden shrink-0 shadow-inner flex items-center justify-center ring-2 ring-black/[0.04]',
      className
    )}
  >
    <img
      src={src}
      alt={alt}
      className="w-full h-full rounded-full object-cover"
      {...props}
    />
  </div>
));
TableArtisanImage.displayName = 'TableArtisanImage';
