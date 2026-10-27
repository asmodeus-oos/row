'use client';
import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccordionContextType {
  activeValue: string | null;
  toggleValue: (val: string) => void;
}

const AccordionContext = React.createContext<AccordionContextType | undefined>(undefined);

export function Accordion({
  defaultValue = null,
  className,
  children,
}: {
  defaultValue?: string | null;
  className?: string;
  children: React.ReactNode;
}) {
  const [activeValue, setActiveValue] = React.useState<string | null>(defaultValue);

  const toggleValue = (val: string) => {
    setActiveValue(activeValue === val ? null : val);
  };

  return (
    <AccordionContext.Provider value={{ activeValue, toggleValue }}>
      <div className={cn('space-y-4 w-full', className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-value={value}
      className={cn(
        'rounded-[28px] bg-[var(--surface-color)] text-[var(--foreground)] shadow-plush-card p-6 sm:p-8 transition-all overflow-hidden',
        className
      )}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { itemValue: value } as any);
        }
        return child;
      })}
    </div>
  );
}

export function AccordionTrigger({
  itemValue,
  className,
  children,
}: {
  itemValue?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const context = React.useContext(AccordionContext);
  if (!context || !itemValue) return null;

  const isOpen = context.activeValue === itemValue;

  return (
    <button
      type="button"
      onClick={() => context.toggleValue(itemValue)}
      className={cn(
        'w-full flex items-center justify-between text-left font-bold text-base sm:text-lg text-[var(--foreground)] group transition-all',
        className
      )}
    >
      <span>{children}</span>
      <div
        className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm shrink-0',
          isOpen
            ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 rotate-180 shadow-md'
            : 'bg-[var(--secondary-color)] text-[var(--foreground)] group-hover:opacity-80'
        )}
      >
        <ChevronDown className="w-5 h-5 stroke-[2.5]" />
      </div>
    </button>
  );
}

export function AccordionContent({
  itemValue,
  className,
  children,
}: {
  itemValue?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const context = React.useContext(AccordionContext);
  if (!context || !itemValue) return null;

  if (context.activeValue !== itemValue) return null;

  return (
    <div
      className={cn(
        'pt-4 text-sm text-neutral-600 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300',
        className
      )}
    >
      {children}
    </div>
  );
}
