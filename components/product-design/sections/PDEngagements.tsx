"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { FadeUp } from "@/components/ui/FadeUp";
import {
  Eyebrow,
  SectionAtmosphere,
  SectionContainer,
} from "@/components/web-engineering/ui/SectionAtmosphere";

const engagements = [
  {
    eyebrow: "Enterprise platform",
    title: "Design system unified twelve product surfaces.",
    lede: "Token architecture, component governance, and adoption programmes that reduced design-to-development variance across a global engineering organisation.",
    metric: { value: 35, suffix: "%", decimals: 0, max: 100 },
    metricLabel: "Faster feature delivery after system adoption",
    align: "left" as const,
  },
  {
    eyebrow: "Consumer marketplace",
    title: "Checkout experience elevated to category leadership.",
    lede: "End-to-end UX redesign, usability validation, and motion principles that increased conversion without compromising accessibility or brand restraint.",
    metric: { value: 4.9, suffix: "★", decimals: 1, max: 5 },
    metricLabel: "App Store rating following redesign launch",
    align: "right" as const,
  },
  {
    eyebrow: "B2B SaaS",
    title: "Onboarding transformed into a competitive advantage.",
    lede: "Research-led information architecture and progressive disclosure that accelerated time-to-value for enterprise administrators and end users alike.",
    metric: { value: 2.3, suffix: "x", decimals: 1, max: 5 },
    metricLabel: "Improvement in activation within ninety days",
    align: "left" as const,
  },
];

function InterfaceVisual({ eyebrow }: { eyebrow: string }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative flex h-full w-full items-center justify-center p-8">
      <motion.div
        className="relative w-[min(90%,380px)] overflow-hidden rounded-[3px] border border-white/[0.1] bg-[#020a14]/95 shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="border-b border-white/[0.06] px-4 py-3">
          <div className="h-px w-8 bg-gradient-to-r from-[#00d4ff]/80 to-transparent" />
          <p className="mt-2 font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.2em] text-[#00d4ff]/75">
            Dashboard
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 p-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="aspect-[4/3] rounded-[2px] border border-white/[0.06] bg-[#00d4ff]/[0.06]"
              aria-hidden
            />
          ))}
        </div>
        <div className="space-y-2 border-t border-white/[0.06] p-4">
          {[0.85, 0.65, 0.72].map((w, i) => (
            <span
              key={i}
              className="block h-1.5 rounded-full bg-[#00d4ff]/20"
              style={{ width: `${w * 100}%` }}
              aria-hidden
            />
          ))}
        </div>
        <p className="border-t border-white/[0.06] px-4 py-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.24em] text-[#b8c0cc]/70">
          {eyebrow}
        </p>
      </motion.div>
    </div>
  );
}

function EngagementCard({
  eyebrow,
  title,
  lede,
  metric,
  metricLabel,
  align,
}: (typeof engagements)[number]) {
  const reduce = useReducedMotion();
  const block = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: block,
    offset: ["start 0.85", "end 0.15"],
  });
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-4%", "4%"],
  );

  const visual = (
    <motion.div
      style={{ y: parallaxY }}
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-[3px] border border-white/[0.08] bg-gradient-to-br from-[#0c1a2e] via-[#061120] to-[#040d18] shadow-[0_32px_80px_rgba(0,0,0,0.5)] ${
        align === "left" ? "lg:order-2" : "lg:order-1"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_40%_25%,rgba(0,212,255,0.1),transparent_55%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 ft-arch-grid opacity-30" aria-hidden />
      <InterfaceVisual eyebrow={eyebrow} />
    </motion.div>
  );

  const copy = (
    <div
      className={`flex flex-col justify-center ${
        align === "left" ? "lg:order-1" : "lg:order-2"
      }`}
    >
      <FadeUp>
        <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.36em] text-[#00d4ff]">
          {eyebrow}
        </p>
        <h3 className="mt-5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#f4f0e8]">
          {title}
        </h3>
        <p className="mt-6 max-w-[48ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.75] tracking-[0.015em] text-[#b8c0cc]">
          {lede}
        </p>
        <div className="mt-12 border-t border-[#00d4ff]/20 pt-10">
          <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.28em] text-[#b8c0cc]">
            {metricLabel}
          </p>
          <p className="mt-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(3rem,7vw,5rem)] font-normal tabular-nums tracking-[-0.03em] text-[#f4f0e8]">
            <AnimatedMetric
              value={metric.value}
              suffix={metric.suffix}
              decimals={metric.decimals}
              max={metric.max}
            />
          </p>
        </div>
      </FadeUp>
    </div>
  );

  return (
    <div
      ref={block}
      className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24"
    >
      {align === "left" ? (
        <>
          {copy}
          {visual}
        </>
      ) : (
        <>
          {visual}
          {copy}
        </>
      )}
    </div>
  );
}

export function PDEngagements() {
  return (
    <SectionAtmosphere
      id="engagements"
      className="scroll-mt-[88px] border-t border-white/[0.04] py-24 sm:py-28 md:py-32 lg:py-40"
      gridOpacity={0.18}
    >
      <SectionContainer>
        <FadeUp>
          <Eyebrow>Selected engagements</Eyebrow>
          <h2 className="mt-4 max-w-[20ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4.2vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]">
            Outcomes that withstand scrutiny.
          </h2>
        </FadeUp>

        <div className="mt-20 flex flex-col gap-24 lg:mt-28 lg:gap-32">
          {engagements.map((e) => (
            <EngagementCard key={e.title} {...e} />
          ))}
        </div>
      </SectionContainer>
    </SectionAtmosphere>
  );
}
