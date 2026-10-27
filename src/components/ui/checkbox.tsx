'use client';
import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CheckboxProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
  disabled?: boolean;
  id?: string;
}

export function Checkbox({
  checked: controlledChecked,
  onCheckedChange,
  className,
  disabled,
  id,
}: CheckboxProps) {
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
      role="checkbox"
      id={id}
      aria-checked={isChecked}
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        'w-8 h-8 rounded-2xl flex items-center justify-center transition-all duration-200 shadow-plush-subtle outline-none select-none shrink-0',
        isChecked
          ? 'bg-black text-white shadow-plush-pill scale-105'
          : 'bg-white hover:bg-neutral-50 ring-1 ring-black/[0.04]',
        disabled && 'opacity-40 cursor-not-allowed',
        className
      )}
    >
      {isChecked && <Check className="w-5 h-5 stroke-[3]" />}
    </button>
  );
}
