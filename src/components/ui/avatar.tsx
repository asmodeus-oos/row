'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'squircle';
  status?: 'online' | 'offline' | 'away' | 'vip';
}

const sizeClasses = {
  xs: 'w-8 h-8 text-[10px]',
  sm: 'w-10 h-10 text-xs',
  md: 'w-14 h-14 text-sm',
  lg: 'w-18 h-18 text-base',
  xl: 'w-22 h-22 text-lg',
};

const shapeClasses = {
  circle: 'rounded-full',
  squircle: 'rounded-[22px]',
};

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, size = 'md', shape = 'circle', status, children, ...props }, ref) => {
    return (
      <div className="relative inline-block">
        <div
          ref={ref}
          className={cn(
            'relative flex shrink-0 overflow-hidden bg-[#E5E3DF] shadow-inner ring-2 ring-black/[0.04] items-center justify-center font-bold text-neutral-800',
            sizeClasses[size],
            shapeClasses[shape],
            className
          )}
          {...props}
        >
          {children}
        </div>
        {status === 'online' && (
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white shadow-sm" />
        )}
        {status === 'away' && (
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-stone-500 ring-2 ring-white shadow-sm" />
        )}
        {status === 'offline' && (
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-neutral-400 ring-2 ring-white shadow-sm" />
        )}
        {status === 'vip' && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white shadow-sm">
            ★
          </span>
        )}
      </div>
    );
  }
);
Avatar.displayName = 'Avatar';

export const AvatarImage = React.forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>(({ className, alt = '', ...props }, ref) => (
  <img
    ref={ref}
    alt={alt}
    className={cn('aspect-square h-full w-full object-cover', className)}
    {...props}
  />
));
AvatarImage.displayName = 'AvatarImage';

export const AvatarFallback = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'flex h-full w-full items-center justify-center font-bold uppercase select-none text-neutral-800 bg-[#E5E3DF]',
      className
    )}
    {...props}
  />
));
AvatarFallback.displayName = 'AvatarFallback';
