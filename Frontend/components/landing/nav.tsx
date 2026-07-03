"use client";

import Link from "next/link";
import { Sprout, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function LandingNav() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-chlorophyll-500 text-white shadow-glow-green">
            <Sprout className="h-4.5 w-4.5" strokeWidth={2.4} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            CropSense
          </span>
        </Link>

        <nav className="hidden items-center gap-8 font-sans text-sm text-ink/70 dark:text-parchment/70 md:flex">
          <a href="#features" className="transition-colors hover:text-ink dark:hover:text-parchment">
            Platform
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-ink dark:hover:text-parchment">
            How it works
          </a>
          <a href="#api" className="transition-colors hover:text-ink dark:hover:text-parchment">
            API
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/predict" className="btn-primary hidden sm:inline-flex">
            Launch Predictor
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
