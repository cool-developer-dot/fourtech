"use client";

import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useHydrationSafeReducedMotion } from "@/components/ui/useHydrationSafeMotion";

const HeroGlobe = dynamic(
  () => import("./HeroGlobe").then((m) => m.HeroGlobe),
  {
    ssr: false,
    loading: () => (
      <div className="relative size-full min-h-[240px] animate-pulse bg-transparent" />
    ),
  },
);

const CYCLE = [
  { phase: "globe" as const, durationMs: 1000 },
  { phase: "web" as const, durationMs: 2000 },
  { phase: "app" as const, durationMs: 2000 },
  { phase: "ai" as const, durationMs: 2000 },
  { phase: "design" as const, durationMs: 2000 },
  { phase: "globe" as const, durationMs: 2000 },
];

const LABELS = {
  web: { title: "Web", hint: "Engineering" },
  app: { title: "App", hint: "Mobile" },
  ai: { title: "AI", hint: "Applied" },
  design: { title: "Design", hint: "Product" },
} as const;

type TextPhase = keyof typeof LABELS;

const ease = [0.22, 1, 0.36, 1] as const;

function PracticeLabel({ phase }: { phase: TextPhase }) {
  const { title, hint } = LABELS[phase];

  return (
    <motion.div
      key={phase}
      className="absolute inset-0 flex flex-col items-center justify-center text-center"
      initial={{ opacity: 0, scale: 0.94, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 1.03, filter: "blur(8px)" }}
      transition={{ duration: 0.55, ease }}
    >
      <div
        className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.12)_0%,transparent_68%)]"
        aria-hidden
      />
      <p className="relative font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.42em] text-[#00d4ff]">
        {hint}
      </p>
      <p className="relative mt-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(3.25rem,14vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.04em] text-[#f4f0e8]">
        <span className="ft-brand-gradient-text">{title}</span>
      </p>
      <span
        className="relative mt-8 block h-px w-16 bg-gradient-to-r from-transparent via-[#00d4ff]/60 to-transparent"
        aria-hidden
      />
    </motion.div>
  );
}

type Props = {
  className?: string;
};

export function HeroVisualCycle({ className = "" }: Props) {
  const reduce = useHydrationSafeReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  const step = CYCLE[stepIndex];
  const isGlobe = step.phase === "globe";
  const textPhase = !isGlobe ? (step.phase as TextPhase) : null;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || reduce) return;

    const timeout = window.setTimeout(() => {
      setStepIndex((i) => (i + 1) % CYCLE.length);
    }, step.durationMs);

    return () => window.clearTimeout(timeout);
  }, [mounted, reduce, stepIndex, step.durationMs]);

  const showGlobe = reduce ? true : isGlobe;
  const showText = !reduce && textPhase !== null;

  return (
    <div
      className={`relative size-full min-h-0 ${className}`}
      aria-live="polite"
      aria-atomic
    >
      <div className="relative size-full">
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: showGlobe ? 1 : 0 }}
          transition={{ duration: 0.5, ease }}
          style={{ pointerEvents: showGlobe ? "auto" : "none" }}
        >
          <HeroGlobe className="size-full" active={showGlobe && mounted} />
        </motion.div>

        <AnimatePresence mode="wait">
          {showText && textPhase ? <PracticeLabel key={textPhase} phase={textPhase} /> : null}
        </AnimatePresence>
      </div>

      {!reduce && mounted ? (
        <div className="sr-only">
          {isGlobe ? "FourTech practices visualization" : `${LABELS[textPhase!].hint} ${LABELS[textPhase!].title}`}
        </div>
      ) : null}
    </div>
  );
}
