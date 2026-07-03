"use client";

import Link from "next/link";
import { ArrowUpRight, Sprout } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="relative border-t border-ink/[0.06] dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="mx-auto max-w-lg font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Bring data to your next planting decision
        </h2>
        <p className="mx-auto mt-4 max-w-md text-ink/60 dark:text-parchment/60">
          Open the predictor and run your first estimate in under a minute.
        </p>
        <Link href="/predict" className="btn-primary mt-8 inline-flex px-7 py-3.5 text-base">
          Launch Predictor
          <ArrowUpRight className="h-4.5 w-4.5" />
        </Link>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-ink/[0.06] px-6 py-8 text-sm text-ink/45 dark:border-white/[0.06] dark:text-parchment/45 sm:flex-row">
        <div className="flex items-center gap-2">
          <Sprout className="h-4 w-4" />
          <span>CropSense</span>
        </div>
        <p>Built for agronomists, powered by machine learning.</p>
      </div>
    </footer>
  );
}
