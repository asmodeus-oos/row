'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export function Separator({
  className,
  orientation = 'horizontal',
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { orientation?: 'horizontal' | 'vertical' }) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        'shrink-0 bg-black/[0.05] rounded-full',
        orientation === 'horizontal' ? 'h-0.5 w-full my-6' : 'h-full w-0.5 mx-4',
        className
      )}
      {...props}
    />
  );
}
