"use client";

import type { ElementType, ReactNode } from "react";
import { Settings as SettingsIcon, Bell, Globe, KeyRound } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <span className="label-eyebrow">Settings</span>
        <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight sm:text-[2.1rem]">
          Workspace preferences
        </h1>
        <p className="mt-2 max-w-xl text-sm text-ink/60 dark:text-parchment/60">
          Interface preview — these controls are not yet wired to a backend.
        </p>
      </div>

      <div className="space-y-4">
        <SettingsRow
          icon={SettingsIcon}
          title="Appearance"
          description="Switch between light and dark mode."
          control={<ThemeToggle />}
        />
        <SettingsRow
          icon={Bell}
          title="Notifications"
          description="Get notified when a prediction finishes running."
          control={
            <span className="rounded-full bg-chlorophyll-500/10 px-3 py-1 font-mono text-xs text-chlorophyll-600 dark:text-chlorophyll-300">
              Enabled
            </span>
          }
        />
        <SettingsRow
          icon={Globe}
          title="Default region"
          description="Pre-fill the Area field with your most-used region."
          control={
            <span className="rounded-full bg-ink/5 px-3 py-1 font-mono text-xs text-ink/50 dark:bg-white/5 dark:text-parchment/50">
              None set
            </span>
          }
        />
        <SettingsRow
          icon={KeyRound}
          title="API endpoint"
          description="The FastAPI backend this workspace predicts against."
          control={
            <span className="rounded-full bg-ink/5 px-3 py-1 font-mono text-xs text-ink/50 dark:bg-white/5 dark:text-parchment/50">
              localhost:8000
            </span>
          }
        />
      </div>
    </div>
  );
}

function SettingsRow({
  icon: Icon,
  title,
  description,
  control,
}: {
  icon: ElementType;
  title: string;
  description: string;
  control: ReactNode;
}) {
  return (
    <div className="glass-surface flex items-center justify-between gap-4 p-5">
      <div className="flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chlorophyll-500/10 text-chlorophyll-600 dark:text-chlorophyll-300">
          <Icon className="h-4.5 w-4.5" />
        </span>
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-0.5 text-xs text-ink/50 dark:text-parchment/50">{description}</p>
        </div>
      </div>
      {control}
    </div>
  );
}
