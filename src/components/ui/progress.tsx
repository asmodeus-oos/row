'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  variant?: 'default' | 'wavy' | 'segmented';
}

export function Progress({
  value = 0,
  variant = 'default',
  className,
  ...props
}: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));

  if (variant === 'wavy') {
    return (
      <div
        className={cn(
          'w-full h-8 bg-[#F4F4F6] rounded-full p-1.5 shadow-inner relative overflow-hidden flex items-center',
          className
        )}
        {...props}
      >
        <div
          className="h-full rounded-full bg-black relative overflow-hidden transition-all duration-500"
          style={{ width: `${clamped}%` }}
        >
          {/* Embedded Sinusoidal Wave SVG Animation */}
          <svg
            className="absolute inset-0 w-full h-full animate-m3-wave-slide opacity-40 text-stone-300"
            viewBox="0 0 200 24"
            preserveAspectRatio="none"
          >
            <path
              d="M0,12 Q12,2 25,12 T50,12 T75,12 T100,12 T125,12 T150,12 T175,12 T200,12"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
            />
          </svg>
        </div>
      </div>
    );
  }

  if (variant === 'segmented') {
    const totalBlocks = 8;
    const filledBlocks = Math.round((clamped / 100) * totalBlocks);
    return (
      <div className={cn('grid grid-cols-8 gap-2.5 w-full', className)} {...props}>
        {Array.from({ length: totalBlocks }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-4 rounded-full transition-all duration-300',
              i < filledBlocks ? 'bg-black shadow-sm' : 'bg-[#F4F4F6]'
            )}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'w-full h-6 rounded-full bg-[#F4F4F6] p-1 shadow-inner relative overflow-hidden',
        className
      )}
      {...props}
    >
      <div
        className="h-full rounded-full bg-black transition-all duration-500 flex items-center justify-end pr-2"
        style={{ width: `${clamped}%` }}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-white shadow-sm" />
      </div>
    </div>
  );
}
