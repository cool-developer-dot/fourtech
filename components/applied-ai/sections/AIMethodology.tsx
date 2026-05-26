"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeUp } from "@/components/ui/FadeUp";
import {
  Eyebrow,
  GoldRuleH,
  SectionAtmosphere,
  SectionContainer,
} from "@/components/web-engineering/ui/SectionAtmosphere";

const phases = [
  {
    n: "01",
    title: "Evaluation Planning",
    body: "Success criteria, golden datasets, and risk taxonomy defined before model selection — so every subsequent decision is measurable.",
  },
  {
    n: "02",
    title: "Architecture & Retrieval Design",
    body: "Chunking, indexing, guardrails, and integration contracts made explicit — bounded contexts for intelligence within your systems.",
  },
  {
    n: "03",
    title: "Engineering & Optimization",
    body: "Incremental delivery with tracing, cost controls, and automated eval gates from the first production traffic.",
  },
  {
    n: "04",
    title: "Monitoring & Stewardship",
    body: "Drift detection, incident response, and ongoing model governance — we remain accountable after deployment.",
  },
] as const;

function TimelineDesktop() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.35"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);

  return (
    <div ref={ref} className="relative mt-20 hidden lg:block">
      <div className="absolute left-[12.5%] right-[12.5%] top-[2.75rem] h-px bg-white/[0.08]" aria-hidden />
      <motion.div
        className="absolute left-[12.5%] right-[12.5%] top-[2.75rem] h-px origin-left bg-gradient-to-r from-[#00d4ff]/80 via-[#00d4ff]/40 to-[#00d4ff]/20 shadow-[0_0_20px_rgba(0,212,255,0.25)]"
        style={{ scaleX: lineScale }}
        aria-hidden
      />
      <div className="grid grid-cols-4 gap-8">
        {phases.map((phase, i) => (
          <FadeUp key={phase.n} delay={i * 0.08}>
            <div className="relative pt-14">
              <span
                className="absolute left-0 top-0 flex h-[2.25rem] w-[2.25rem] items-center justify-center rounded-full border border-[#00d4ff]/40 bg-[#061120] font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[10px] text-[#7ee8ff] shadow-[0_0_24px_rgba(0,212,255,0.15)]"
                aria-hidden
              >
                {phase.n}
              </span>
              <h3 className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-2xl font-normal tracking-[-0.02em] text-[#f4f0e8]">
                {phase.title}
              </h3>
              <p className="mt-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.75] text-[#b8c0cc]">
                {phase.body}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </div>
  );
}

function TimelineMobile() {
  return (
    <div className="relative mt-14 space-y-0 lg:hidden">
      <div className="absolute bottom-8 left-[1.1rem] top-8 w-px bg-gradient-to-b from-[#00d4ff]/50 via-[#00d4ff]/20 to-transparent" aria-hidden />
      {phases.map((phase, i) => (
        <FadeUp key={phase.n} delay={i * 0.06}>
          <div className="relative flex gap-8 pb-12 pl-12 last:pb-0">
            <span
              className="absolute left-0 top-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#00d4ff]/35 bg-[#061120] font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[9px] text-[#7ee8ff]"
              aria-hidden
            >
              {phase.n}
            </span>
            <div>
              <h3 className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-xl font-normal tracking-[-0.02em] text-[#f4f0e8]">
                {phase.title}
              </h3>
              <p className="mt-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.75] text-[#b8c0cc]">
                {phase.body}
              </p>
            </div>
          </div>
        </FadeUp>
      ))}
    </div>
  );
}

export function AIMethodology() {
  return (
    <SectionAtmosphere
      id="methodology"
      className="scroll-mt-[88px] border-t border-white/[0.04] py-24 sm:py-28 md:py-32 lg:py-40"
      gridOpacity={0.2}
    >
      <SectionContainer>
        <FadeUp>
          <Eyebrow>How we work</Eyebrow>
          <h2 className="mt-4 max-w-[22ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4.2vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]">
            A methodology built for governed intelligence.
          </h2>
          <GoldRuleH className="mt-6 max-w-[14rem]" />
        </FadeUp>
        <TimelineDesktop />
        <TimelineMobile />
      </SectionContainer>
    </SectionAtmosphere>
  );
}
