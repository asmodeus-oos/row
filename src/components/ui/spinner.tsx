'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SpinnerProps extends React.SVGAttributes<SVGSVGElement> {
  variant?: 'wavy' | 'dual' | 'coral' | 'arc' | 'bounce';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  sm: 'w-6 h-6',
  md: 'w-10 h-10',
  lg: 'w-14 h-14',
  xl: 'w-18 h-18',
};

export function Spinner({
  variant = 'wavy',
  size = 'md',
  className,
  ...props
}: SpinnerProps) {
  if (variant === 'bounce') {
    return (
      <div className="flex items-center gap-1.5 h-10">
        <span className="w-2.5 h-4 rounded-full bg-black animate-bounce" />
        <span className="w-2.5 h-4 rounded-full bg-black animate-bounce [animation-delay:0.15s]" />
        <span className="w-2.5 h-4 rounded-full bg-black animate-bounce [animation-delay:0.3s]" />
      </div>
    );
  }

  if (variant === 'arc') {
    return (
      <div
        className={cn(
          'rounded-full border-4 border-neutral-200 border-t-black animate-spin',
          sizeClasses[size],
          className
        )}
      />
    );
  }

  if (variant === 'dual') {
    return (
      <div className={cn('relative inline-block', sizeClasses[size], className)}>
        <svg className="w-full h-full text-neutral-300 absolute inset-0" viewBox="0 0 50 50">
          <path
            d="M25,6 C29,10 33,8 37,13 C41,17 39,22 43,26 C39,30 41,35 37,39 C33,43 29,41 25,46 C21,41 17,43 13,39 C9,35 11,30 7,26 C11,22 9,17 13,13 C17,8 21,10 25,6 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
          />
        </svg>
        <svg
          className="w-full h-full text-[var(--foreground)] animate-m3-wavy-spin absolute inset-0"
          viewBox="0 0 50 50"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        >
          <path
            d="M25,6 C29,10 33,8 37,13 C41,17 39,22 43,26"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  const strokeColor = variant === 'coral' ? 'text-red-500' : 'text-black';

  return (
    <svg
      className={cn(
        'animate-m3-wavy-spin',
        sizeClasses[size],
        strokeColor,
        className
      )}
      viewBox="0 0 50 50"
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      {...props}
    >
      <path
        d="M25,6 C29,10 33,8 37,13 C41,17 39,22 43,26 C39,30 41,35 37,39 C33,43 29,41 25,46 C21,41 17,43 13,39 C9,35 11,30 7,26 C11,22 9,17 13,13 C17,8 21,10 25,6 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
