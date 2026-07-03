"use client";

import * as React from "react";
import { ChevronDown, Search, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ComboboxProps {
  label: string;
  placeholder?: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  icon?: React.ReactNode;
}

export function Combobox({
  label,
  placeholder = "Search…",
  options,
  value,
  onChange,
  icon,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const rootRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const filtered = React.useMemo(() => {
    if (!query) return options;
    const q = query.toLowerCase();
    return options.filter((o) => o.toLowerCase().includes(q));
  }, [options, query]);

  React.useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  React.useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <label className="mb-1.5 block text-xs font-medium text-ink/55 dark:text-parchment/55">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex w-full items-center gap-2.5 rounded-xl border border-ink/10 bg-white/60 px-3.5 py-3 text-left text-sm backdrop-blur-md transition-colors",
          "dark:border-white/10 dark:bg-white/[0.04]",
          open && "border-chlorophyll-400/60 ring-2 ring-chlorophyll-400/20"
        )}
      >
        {icon}
        <span className={cn("flex-1 truncate", !value && "text-ink/40 dark:text-parchment/40")}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-ink/40 transition-transform dark:text-parchment/40",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-ink/10 bg-white/95 shadow-glass backdrop-blur-2xl dark:border-white/10 dark:bg-ink-3/95"
          >
            <div className="flex items-center gap-2 border-b border-ink/10 px-3 py-2.5 dark:border-white/10">
              <Search className="h-3.5 w-3.5 text-ink/40 dark:text-parchment/40" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${label.toLowerCase()}…`}
                className="w-full bg-transparent text-sm outline-none placeholder:text-ink/35 dark:placeholder:text-parchment/35"
              />
            </div>
            <ul role="listbox" className="max-h-56 overflow-y-auto p-1.5">
              {filtered.length === 0 && (
                <li className="px-3 py-2.5 text-sm text-ink/40 dark:text-parchment/40">
                  No matches for “{query}”
                </li>
              )}
              {filtered.map((opt) => (
                <li key={opt}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                      setQuery("");
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors",
                      "hover:bg-chlorophyll-500/10",
                      opt === value && "bg-chlorophyll-500/10 text-chlorophyll-700 dark:text-chlorophyll-300"
                    )}
                  >
                    {opt}
                    {opt === value && <Check className="h-3.5 w-3.5" />}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
