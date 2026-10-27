'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  pill?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, pill = true, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex w-full bg-[var(--secondary-color)] text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] font-medium text-sm transition-all shadow-inner outline-none disabled:cursor-not-allowed disabled:opacity-40 focus:ring-2 focus:ring-[var(--foreground)] border-none',
          pill ? 'h-14 rounded-full px-7' : 'h-12 rounded-[22px] px-5',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[140px] w-full rounded-[28px] bg-[var(--secondary-color)] p-6 text-sm font-medium text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] shadow-inner outline-none transition-all focus:ring-2 focus:ring-[var(--foreground)] border-none disabled:cursor-not-allowed disabled:opacity-40 leading-relaxed',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';
