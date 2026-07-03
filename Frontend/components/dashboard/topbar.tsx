"use client";

import { Menu, Bell } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ink/[0.07] bg-parchment/80 px-5 py-4 backdrop-blur-xl dark:border-white/[0.07] dark:bg-ink/80 sm:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-ink/60 hover:bg-ink/5 dark:text-parchment/60 dark:hover:bg-white/5 md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <p className="font-display text-base font-semibold leading-none tracking-tight sm:text-lg">
            Prediction Tool
          </p>
          <p className="mt-1 hidden font-mono text-[11px] uppercase tracking-wider text-ink/40 dark:text-parchment/40 sm:block">
            CropSense · Yield Engine
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <button
          className="relative hidden h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white/50 text-ink/60 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-parchment/60 sm:flex"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-harvest-400" />
        </button>

        <ThemeToggle />

        <div className="flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/50 py-1 pl-1 pr-3 backdrop-blur-md dark:border-white/10 dark:bg-white/5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-chlorophyll-400 to-chlorophyll-700 font-mono text-[11px] font-semibold text-white">
            kk
          </span>
          <span className="hidden font-sans text-sm font-medium text-ink/80 dark:text-parchment/80 sm:inline">
            kedar kadam
          </span>
        </div>
      </div>
    </header>
  );
}
