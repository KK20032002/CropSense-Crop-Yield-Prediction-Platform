"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
  icon?: React.ReactNode;
  min?: number;
  max?: number;
  step?: number;
  helper?: string;
}

export function NumberField({
  label,
  value,
  onChange,
  suffix,
  icon,
  min,
  max,
  step = 0.1,
  helper,
}: NumberFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-ink/55 dark:text-parchment/55">
        {label}
      </label>
      <div className="flex items-center gap-2.5 rounded-xl border border-ink/10 bg-white/60 px-3.5 py-3 backdrop-blur-md transition-colors focus-within:border-chlorophyll-400/60 focus-within:ring-2 focus-within:ring-chlorophyll-400/20 dark:border-white/10 dark:bg-white/[0.04]">
        {icon}
        <input
          type="number"
          inputMode="decimal"
          value={Number.isNaN(value) ? "" : value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(e.target.valueAsNumber)}
          className={cn(
            "w-full bg-transparent text-sm outline-none",
            "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          )}
        />
        {suffix && (
          <span className="shrink-0 font-mono text-xs text-ink/40 dark:text-parchment/40">
            {suffix}
          </span>
        )}
      </div>
      {helper && (
        <p className="mt-1.5 text-[11px] text-ink/40 dark:text-parchment/40">{helper}</p>
      )}
    </div>
  );
}
