'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

interface PopoverContextType {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const PopoverContext = React.createContext<PopoverContextType | undefined>(undefined);

export function Popover({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <PopoverContext.Provider value={{ open, setOpen }}>
      <div className="relative inline-block">{children}</div>
    </PopoverContext.Provider>
  );
}

export function PopoverTrigger({ children }: { children: React.ReactNode }) {
  const context = React.useContext(PopoverContext);
  if (!context) throw new Error('PopoverTrigger must be within Popover');

  return (
    <div
      onClick={() => context.setOpen(!context.open)}
      className="inline-block cursor-pointer"
    >
      {children}
    </div>
  );
}

export function PopoverContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const context = React.useContext(PopoverContext);
  if (!context || !context.open) return null;

  return (
    <div
      className={cn(
        'absolute z-50 mt-3 w-80 rounded-[32px] bg-[var(--surface-color)] text-[var(--foreground)] p-6 shadow-plush-modal animate-in fade-in zoom-in-95 duration-200 border-none',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function Tooltip({
  content,
  children,
  className,
}: {
  content: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const [visible, setVisible] = React.useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div
          role="tooltip"
          className={cn(
            'absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 whitespace-nowrap rounded-full bg-black px-4 py-1.5 text-xs font-bold text-white shadow-plush-card animate-in fade-in zoom-in-95 duration-150',
            className
          )}
        >
          {content}
        </div>
      )}
    </div>
  );
}
