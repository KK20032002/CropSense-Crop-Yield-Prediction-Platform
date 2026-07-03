"use client";

import { motion } from "framer-motion";
import { Zap, BrainCircuit, Radio } from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    eyebrow: "01",
    title: "Fast predictions",
    description:
      "Get a yield estimate back in under a second. No batch jobs, no waiting on a queue — just enter your field data and go.",
  },
  {
    icon: BrainCircuit,
    eyebrow: "02",
    title: "ML-powered insights",
    description:
      "Trained on historical rainfall, pesticide use, temperature, and regional harvest records to surface patterns a spreadsheet can't.",
  },
  {
    icon: Radio,
    eyebrow: "03",
    title: "Real-time API integration",
    description:
      "One POST request returns one number. Drop it into your existing farm-management stack, dashboards, or reporting tools.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative border-t border-ink/[0.06] py-24 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-16 max-w-xl text-center">
          <span className="label-eyebrow">Why teams use CropSense</span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Built like an instrument, not a form
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-surface group p-7"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-chlorophyll-500/10 text-chlorophyll-600 dark:text-chlorophyll-300">
                  <f.icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="font-mono text-xs text-ink/30 dark:text-parchment/30">
                  {f.eyebrow}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                {f.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/60 dark:text-parchment/60">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
