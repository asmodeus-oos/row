'use client';
import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DrawerContextType {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DrawerContext = React.createContext<DrawerContextType | undefined>(undefined);

export interface DrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function Drawer({ open: controlledOpen, onOpenChange: setControlledOpen, children }: DrawerProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
  const onOpenChange = setControlledOpen || setUncontrolledOpen;

  return (
    <DrawerContext.Provider value={{ open, onOpenChange }}>
      {children}
    </DrawerContext.Provider>
  );
}


export function DrawerTrigger({ children }: { children: React.ReactNode }) {
  const context = React.useContext(DrawerContext);
  if (!context) throw new Error('DrawerTrigger must be used within Drawer');

  return (
    <div className="inline-block" onClick={() => context.onOpenChange(true)}>
      {children}
    </div>
  );
}

export interface DrawerContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: 'right' | 'left' | 'bottom';
}

export function DrawerContent({
  className,
  side = 'right',
  children,
  ...props
}: DrawerContentProps) {
  const context = React.useContext(DrawerContext);
  if (!context || !context.open) return null;

  const sideStyles = {
    right: 'right-0 top-0 bottom-0 justify-end',
    left: 'left-0 top-0 bottom-0 justify-start',
    bottom: 'bottom-0 left-0 right-0 justify-end flex-col',
  };

  const cardWidthStyles = {
    right: 'w-full max-w-md h-full',
    left: 'w-full max-w-md h-full',
    bottom: 'w-full max-w-2xl max-h-[85vh]',
  };

  return (
    <div className="fixed inset-0 z-50 flex bg-black/40 backdrop-blur-md transition-all">
      {/* Background click dismiss */}
      <div className="absolute inset-0" onClick={() => context.onOpenChange(false)} />

      {/* Floating Big Card with 5% margin all around */}
      <div className={cn('relative z-10 p-4 sm:p-6 lg:p-8 flex w-full pointer-events-none', sideStyles[side])}>
        <div
          className={cn(
            'pointer-events-auto bg-[var(--surface-color)] text-[var(--foreground)] rounded-[44px] shadow-plush-modal p-8 sm:p-10 flex flex-col justify-between overflow-y-auto transition-all',
            cardWidthStyles[side],
            className
          )}
          {...props}
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.04]">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Nestify Drawer Card
              </span>
              <button
                onClick={() => context.onOpenChange(false)}
                className="w-11 h-11 rounded-full bg-[var(--secondary-color)] hover:bg-[var(--secondary-color)]/80 text-[var(--foreground)] flex items-center justify-center transition active:scale-95"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

