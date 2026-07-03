"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Signature element: drifting topographic field rows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] text-chlorophyll-500/[0.10] dark:text-chlorophyll-300/[0.09]"
      >
        <div className="field-lines animate-drift h-full w-full" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 contour-bg"
      />

      <div className="mx-auto max-w-6xl px-6 pb-28 pt-20 md:pt-28">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            variants={item}
            className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/50 px-4 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
          >
            <Sparkles className="h-3.5 w-3.5 text-harvest-500" />
            <span className="label-eyebrow">Field-tested ML, season after season</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-[2.6rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl"
          >
            AI Crop Yield
            <br />
            <span className="text-gradient-crop italic">Prediction System</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-balance font-sans text-lg leading-relaxed text-ink/65 dark:text-parchment/65"
          >
            Predict agricultural yield using machine learning and
            environmental data — rainfall, pesticide use, temperature, and
            regional history, distilled into one number you can plan around.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/predict" className="btn-primary px-7 py-3.5 text-base">
              Launch Predictor
              <ArrowUpRight className="h-4.5 w-4.5" />
            </Link>
            <a href="#how-it-works" className="btn-ghost px-6 py-3.5 text-base">
              See how it works
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mx-auto mt-16 flex max-w-lg items-center justify-center gap-8 font-mono text-xs uppercase tracking-wider text-ink/45 dark:text-parchment/45"
          >
            <span>100+ regions</span>
            <span className="h-1 w-1 rounded-full bg-current" />
            <span>11 crop types</span>
            <span className="h-1 w-1 rounded-full bg-current" />
            <span>Sub-second inference</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
