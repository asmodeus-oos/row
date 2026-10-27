'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
  className?: string;
  disabled?: boolean;
}

export function Slider({
  value: controlledValue,
  defaultValue = 500,
  min = 100,
  max = 1500,
  step = 10,
  onValueChange,
  className,
  disabled,
}: SliderProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const val = controlledValue !== undefined ? controlledValue : uncontrolledValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value);
    if (controlledValue === undefined) {
      setUncontrolledValue(next);
    }
    onValueChange?.(next);
  };

  return (
    <div className={cn('relative flex w-full touch-none select-none items-center', className)}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={val}
        disabled={disabled}
        onChange={handleChange}
        className="w-full h-4 bg-[#E5E3DF] rounded-full appearance-none cursor-pointer accent-black shadow-inner disabled:opacity-40 disabled:cursor-not-allowed"
      />
    </div>
  );
}
