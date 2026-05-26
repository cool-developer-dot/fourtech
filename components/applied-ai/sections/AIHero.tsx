"use client";

import { motion } from "framer-motion";
import { HeroNav } from "@/components/hero/HeroNav";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AIHeroVisual } from "../AIHeroVisual";

const ease = [0.22, 1, 0.36, 1] as const;

export function AIHero() {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-[#061120] text-[#f4f0e8]">
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_65%_20%,rgba(30,58,138,0.12)_0%,transparent_52%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_55%,rgba(0,212,255,0.05)_0%,transparent_48%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.15, ease }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(6,17,32,0.55)_100%)]"
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061120]/78 via-transparent to-transparent"
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_65%,rgba(0,212,255,0.035)_0%,transparent_42%)]"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 ft-noise opacity-[0.04]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]"
        aria-hidden
      />

      <HeroNav />

      <motion.div
        className="relative z-10 flex min-h-[100dvh] flex-col pt-[92px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease }}
      >
        <div className="relative mx-auto flex w-full max-w-[1920px] flex-1 flex-col px-4 pb-16 pt-4 sm:px-6 md:px-8 lg:grid lg:min-h-0 lg:grid-cols-[minmax(0,46%)_minmax(0,54%)] lg:items-center lg:gap-x-10 lg:px-10 lg:pb-20 lg:pt-6 xl:gap-x-12 xl:px-12 2xl:px-16">
          <motion.div
            className="relative z-20 flex flex-col justify-center lg:col-start-1"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease }}
          >
            <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 md:mb-7">
              <p className="shrink-0 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.44em] text-[#00d4ff]">
                03 — Applied Artificial Intelligence
              </p>
              <span
                className="hidden h-px min-w-[3rem] flex-1 bg-gradient-to-r from-[#00d4ff]/85 to-transparent md:block md:max-w-[min(280px,26vw)]"
                aria-hidden
              />
            </div>

            <h1 className="max-w-[min(100%,640px)] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2.35rem,5.8vw,5.4rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#f4f0e8] antialiased">
              <span className="block">Artificial intelligence</span>
              <span className="block">in production.</span>
              <span className="relative block">
                Not in demonstration.
                <span
                  className="pointer-events-none absolute -bottom-1 left-0 h-px w-[min(100%,420px)] bg-gradient-to-r from-[#00d4ff]/70 via-[#00d4ff]/30 to-transparent"
                  aria-hidden
                />
              </span>
            </h1>

            <p className="mt-7 max-w-[min(100%,480px)] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13.5px] leading-[1.74] tracking-[0.015em] text-[#b8c0cc] md:mt-8 md:text-[14.5px]">
              We design and deploy governed AI systems for enterprises that require
              explainability, evaluation rigor, and operational accountability —
              not novelty for its own sake.
            </p>

            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-3.5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease }}
            >
              <motion.a
                href="/#contact"
                className="group relative inline-flex min-h-[44px] items-center justify-center overflow-hidden rounded-[3px] bg-gradient-to-b from-[#00d4ff] via-[#00b8e0] to-[#0088b8] px-6.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9.5px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_0_1px_rgba(0,212,255,0.4),0_14px_48px_rgba(0,212,255,0.48),inset_0_1px_0_rgba(255,255,255,0.15)]"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.28, ease }}
              >
                <span className="pointer-events-none absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/18 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[100%]" />
                <span className="relative z-10">BEGIN A CONVERSATION</span>
              </motion.a>
              <MagneticButton href="#methodology">OUR APPROACH</MagneticButton>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative z-10 mt-14 flex min-h-[320px] items-center lg:col-start-2 lg:mt-0 lg:min-h-[min(520px,72svh)]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
          >
            <AIHeroVisual className="h-[min(72vmin,560px)] w-full lg:h-full" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
