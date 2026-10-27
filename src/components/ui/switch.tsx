'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SwitchProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
  disabled?: boolean;
  id?: string;
}

export function Switch({
  checked: controlledChecked,
  onCheckedChange,
  className,
  disabled,
  id,
}: SwitchProps) {
  const [uncontrolledChecked, setUncontrolledChecked] = React.useState(false);
  const isChecked = controlledChecked !== undefined ? controlledChecked : uncontrolledChecked;

  const handleClick = () => {
    if (disabled) return;
    const next = !isChecked;
    if (controlledChecked === undefined) {
      setUncontrolledChecked(next);
    }
    onCheckedChange?.(next);
  };

  return (
    <button
      type="button"
      role="switch"
      id={id}
      aria-checked={isChecked}
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        'w-18 h-10 rounded-full transition-colors duration-300 p-1.5 flex items-center shadow-inner outline-none select-none shrink-0',
        isChecked ? 'bg-black' : 'bg-neutral-300',
        disabled && 'opacity-40 cursor-not-allowed',
        className
      )}
    >
      <div
        className={cn(
          'w-7 h-7 rounded-full bg-white shadow-plush-pill transition-transform duration-300',
          isChecked ? 'translate-x-8' : 'translate-x-0'
        )}
      />
    </button>
  );
}
