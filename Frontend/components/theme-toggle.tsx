"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative inline-flex h-9 w-16 shrink-0 items-center rounded-full border border-ink/10 bg-white/50 px-1 backdrop-blur-md transition-colors duration-300",
        "dark:border-white/10 dark:bg-white/5",
        className
      )}
    >
      <span
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-glass-sm transition-transform duration-300 ease-out dark:bg-ink-3",
          mounted && isDark ? "translate-x-7" : "translate-x-0"
        )}
      >
        {mounted && isDark ? (
          <Moon className="h-3.5 w-3.5 text-chlorophyll-300" strokeWidth={2.2} />
        ) : (
          <Sun className="h-3.5 w-3.5 text-harvest-500" strokeWidth={2.2} />
        )}
      </span>
    </button>
  );
}
