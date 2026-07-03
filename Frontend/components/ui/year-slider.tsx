"use client";

import { CalendarDays } from "lucide-react";

export function YearSlider({
  value,
  onChange,
  min,
  max,
}: {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
}) {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="block text-xs font-medium text-ink/55 dark:text-parchment/55">
          Year
        </label>
        <span className="font-mono text-xs text-chlorophyll-600 dark:text-chlorophyll-300">
          {value}
        </span>
      </div>

      <div className="rounded-xl border border-ink/10 bg-white/60 px-3.5 py-3 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]">
        <div className="flex items-center gap-3">
          <CalendarDays className="h-4 w-4 shrink-0 text-ink/40 dark:text-parchment/40" />

          <input
            type="range"
            min={min}
            max={max}
            step={1}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="range-slider h-1.5 w-full flex-1 cursor-pointer appearance-none rounded-full bg-ink/10 dark:bg-white/10"
            style={{
              backgroundImage: `linear-gradient(90deg, #5FBF73 ${percent}%, transparent ${percent}%)`,
            }}
            aria-label="Year"
          />

          <input
            type="number"
            min={min}
            max={max}
            value={value}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, n)));
            }}
            className="w-16 shrink-0 rounded-lg border border-ink/10 bg-transparent px-2 py-1 text-center font-mono text-xs outline-none focus:border-chlorophyll-400/60 dark:border-white/10"
          />
        </div>
      </div>

      <style jsx global>{`
        input[type="range"].range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 999px;
          background: #ffffff;
          border: 3px solid #5fbf73;
          box-shadow: 0 2px 6px rgba(11, 18, 14, 0.25);
          cursor: pointer;
          margin-top: -0.5px;
        }
        input[type="range"].range-slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 999px;
          background: #ffffff;
          border: 3px solid #5fbf73;
          box-shadow: 0 2px 6px rgba(11, 18, 14, 0.25);
          cursor: pointer;
        }
        input[type="range"].range-slider::-webkit-slider-runnable-track {
          height: 6px;
          border-radius: 999px;
        }
      `}</style>
    </div>
  );
}
