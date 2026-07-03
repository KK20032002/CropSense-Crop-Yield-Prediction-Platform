"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Gauge, TrendingUp, AlertTriangle } from "lucide-react";
import { useCountUp } from "@/lib/use-count-up";
import type { CropPredictionRequest } from "@/lib/api";

export function ResultCard({
  prediction,
  inputs,
  error,
}: {
  prediction: number | null;
  inputs: CropPredictionRequest | null;
  error: string | null;
}) {
  const animated = useCountUp(prediction ?? 0, 1400, prediction !== null);

  return (
    <AnimatePresence mode="wait">
      {error ? (
        <motion.div
          key="error"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-surface flex items-start gap-3 border-terracotta-400/30 p-5"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-400" />
          <div>
            <p className="text-sm font-semibold text-terracotta-500 dark:text-terracotta-300">
              Prediction failed
            </p>
            <p className="mt-1 text-sm text-ink/60 dark:text-parchment/60">{error}</p>
          </div>
        </motion.div>
      ) : prediction !== null && inputs ? (
        <motion.div
          key="result"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel relative overflow-hidden p-1.5"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-chlorophyll-400/20 blur-3xl"
          />
          <div className="relative rounded-[1.6rem] bg-white/40 p-7 dark:bg-ink-3/50 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="label-eyebrow flex items-center gap-2 text-chlorophyll-600 dark:text-chlorophyll-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-chlorophyll-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-chlorophyll-500" />
                </span>
                Prediction complete
              </span>
              <Gauge className="h-4.5 w-4.5 text-ink/30 dark:text-parchment/30" />
            </div>

            <p className="mt-6 text-sm text-ink/55 dark:text-parchment/55">
              Predicted Yield
            </p>
            <div className="mt-1 flex items-baseline gap-2.5">
              <span className="font-mono text-4xl font-semibold tracking-tight text-ink dark:text-parchment sm:text-5xl">
                {animated.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
              <span className="font-sans text-base font-medium text-ink/50 dark:text-parchment/50">
                tonnes
              </span>
            </div>

            <div className="mt-6 flex items-center gap-1.5 text-xs text-chlorophyll-600 dark:text-chlorophyll-300">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>
                {inputs.Item} · {inputs.Area} · {inputs.Year}
              </span>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 border-t border-ink/[0.08] pt-5 dark:border-white/[0.08] sm:grid-cols-4">
              <ReadoutStat label="Rainfall" value={`${inputs.average_rain_fall_mm_per_year} mm/yr`} />
              <ReadoutStat label="Pesticides" value={`${inputs.pesticides_tonnes} t`} />
              <ReadoutStat label="Avg Temp" value={`${inputs.avg_temp}°C`} />
              <ReadoutStat label="Year" value={`${inputs.Year}`} />
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="glass-surface flex flex-col items-center justify-center gap-3 p-10 text-center"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-chlorophyll-500/10 text-chlorophyll-500">
            <Gauge className="h-5 w-5" />
          </span>
          <p className="text-sm font-medium text-ink/60 dark:text-parchment/60">
            Your yield estimate will appear here
          </p>
          <p className="max-w-[220px] text-xs text-ink/40 dark:text-parchment/40">
            Fill in the field data and run a prediction to see the readout.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ReadoutStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-wider text-ink/35 dark:text-parchment/35">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium text-ink/75 dark:text-parchment/75">{value}</p>
    </div>
  );
}
