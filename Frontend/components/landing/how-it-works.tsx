"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    label: "Input",
    title: "Describe the field",
    detail: "Region, crop, year, rainfall, pesticide use, and average temperature.",
  },
  {
    label: "Inference",
    title: "Model runs the numbers",
    detail: "Your inputs are sent to the prediction API and scored against trained yield patterns.",
  },
  {
    label: "Output",
    title: "Read the yield estimate",
    detail: "A single figure, in hectograms per hectare, ready to plan a season around.",
  },
];

const codeSample = `POST /predict
Content-Type: application/json

{
  "Area": "India",
  "Item": "Rice, paddy",
  "Year": 2024,
  "average_rain_fall_mm_per_year": 1083.5,
  "pesticides_tonnes": 3843.0,
  "avg_temp": 26.3
}`;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative border-t border-ink/[0.06] py-24 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 md:grid-cols-2 md:gap-10">
          <div>
            <span className="label-eyebrow">How it works</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Three inputs to one
              <br /> confident estimate
            </h2>

            <ol className="mt-10 space-y-8">
              {STEPS.map((step, i) => (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-5"
                >
                  <span className="font-mono text-xs font-medium text-chlorophyll-600 dark:text-chlorophyll-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="label-eyebrow mb-1 text-ink/40 dark:text-parchment/40">
                      {step.label}
                    </p>
                    <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/60 dark:text-parchment/60">
                      {step.detail}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          <motion.div
            id="api"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel h-fit self-center p-1.5"
          >
            <div className="rounded-[1.6rem] bg-ink px-6 py-6">
              <div className="mb-4 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-terracotta-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-harvest-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-chlorophyll-400/70" />
                <span className="ml-3 font-mono text-[11px] text-parchment/40">
                  predict.sh
                </span>
              </div>
              <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-parchment/85">
                <code>{codeSample}</code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
