import { PredictionPanel } from "@/components/predict/prediction-panel";
import { Activity, Gauge, Timer } from "lucide-react";

const STATS = [
  { label: "Model accuracy", value: "94.2%", icon: Gauge },
  { label: "Predictions today", value: "1,284", icon: Activity },
  { label: "Avg response time", value: "310 ms", icon: Timer },
];

export default function PredictPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <span className="label-eyebrow">Prediction Tool</span>
        <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight sm:text-[2.1rem]">
          Estimate your crop yield
        </h1>
        <p className="mt-2 max-w-xl text-sm text-ink/60 dark:text-parchment/60">
          Enter your region, crop, and environmental conditions to generate an
          ML-backed yield estimate from the live prediction API.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div key={stat.label} className="glass-surface flex items-center gap-3.5 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chlorophyll-500/10 text-chlorophyll-600 dark:text-chlorophyll-300">
              <stat.icon className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="font-mono text-lg font-semibold leading-none">{stat.value}</p>
              <p className="mt-1 text-xs text-ink/50 dark:text-parchment/50">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <PredictionPanel />
    </div>
  );
}
