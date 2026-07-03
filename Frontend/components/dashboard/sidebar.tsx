"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FlaskConical,
  History,
  Settings,
  Sprout,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/predict", icon: LayoutDashboard },
  { label: "Prediction Tool", href: "/predict", icon: FlaskConical, primary: true },
  { label: "History", href: "/predict/history", icon: History },
  { label: "Settings", href: "/predict/settings", icon: Settings },
];

export function Sidebar({
  open,
  onClose,
}: {
  open?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm md:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-ink/[0.07] bg-parchment/95 backdrop-blur-xl transition-transform duration-300 dark:border-white/[0.07] dark:bg-ink-2/95",
          "md:sticky md:top-0 md:h-screen md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-chlorophyll-500 text-white shadow-glow-green">
              <Sprout className="h-4.5 w-4.5" strokeWidth={2.4} />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              CropSense
            </span>
          </Link>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink/50 hover:bg-ink/5 dark:text-parchment/50 dark:hover:bg-white/5 md:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          <p className="label-eyebrow px-3 pb-2 text-ink/35 dark:text-parchment/35">
            Workspace
          </p>
          {NAV_ITEMS.map((navItem) => {
            // "Prediction Tool" is the functional route for this build;
            // Dashboard/History/Settings are present for structure and UI only.
            const active = Boolean(navItem.primary) && pathname === "/predict";

            return (
              <Link
                key={navItem.label}
                href={navItem.href}
                onClick={onClose}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-chlorophyll-500/12 text-chlorophyll-700 dark:text-chlorophyll-300"
                    : "text-ink/60 hover:bg-ink/5 hover:text-ink dark:text-parchment/60 dark:hover:bg-white/5 dark:hover:text-parchment"
                )}
              >
                <navItem.icon
                  className={cn(
                    "h-4.5 w-4.5",
                    active ? "text-chlorophyll-600 dark:text-chlorophyll-300" : ""
                  )}
                  strokeWidth={2}
                />
                {navItem.label}
                {active && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-chlorophyll-500" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-ink/[0.07] p-4 dark:border-white/[0.07]">
          <div className="glass-surface flex items-center gap-3 p-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-harvest-400/20 font-mono text-xs font-semibold text-harvest-600 dark:text-harvest-300">
              v2
            </span>
            <div className="text-xs">
              <p className="font-medium text-ink/80 dark:text-parchment/80">Model v2.3</p>
              <p className="text-ink/45 dark:text-parchment/45">Updated this season</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
