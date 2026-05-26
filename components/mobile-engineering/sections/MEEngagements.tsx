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
    eyebrow: "Consumer fintech",
    title: "Mobile banking elevated to institutional trust.",
    lede: "Biometric authentication, certificate pinning, and a design system that satisfied both brand guardians and security auditors — shipped across iOS and Android in parallel.",
    metric: { value: 4.8, suffix: "★", decimals: 1, max: 5 },
    metricLabel: "App Store rating sustained twelve months",
    align: "left" as const,
  },
  {
    eyebrow: "Logistics network",
    title: "Field operations orchestrated across disconnected networks.",
    lede: "Offline-first architecture, background sync, and barcode workflows that kept drivers productive when connectivity dropped — without data loss or duplicate submissions.",
    metric: { value: 1.2, suffix: "M+", decimals: 1, max: 10 },
    metricLabel: "Monthly active field sessions",
    align: "right" as const,
  },
  {
    eyebrow: "Healthcare platform",
    title: "Patient engagement scaled with clinical-grade reliability.",
    lede: "HIPAA-aligned mobile architecture, push notification governance, and crash-free sessions that gave clinical leadership confidence during peak appointment volume.",
    metric: { value: 99.9, suffix: "%", decimals: 1, max: 100 },
    metricLabel: "Crash-free sessions across release window",
    align: "left" as const,
  },
];

function MobileProductVisual({ eyebrow }: { eyebrow: string }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative flex h-full w-full items-center justify-center p-8">
      <motion.div
        className="relative h-[min(72%,320px)] w-[min(42%,180px)] rounded-[20px] border border-white/[0.12] bg-[#020a14]/95 p-[6px] shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex h-full flex-col rounded-[14px] border border-white/[0.05] bg-[#061120] p-4 pt-6">
          <div className="mb-3 h-px w-8 bg-gradient-to-r from-[#00d4ff]/80 to-transparent" />
          <div className="space-y-2">
            {[0.72, 0.58, 0.64, 0.4].map((w, i) => (
              <span
                key={i}
                className="block h-1.5 rounded-full bg-[#00d4ff]/20"
                style={{ width: `${w * 100}%` }}
                aria-hidden
              />
            ))}
          </div>
          <motion.div
            className="mt-auto grid grid-cols-2 gap-2 pt-6"
            animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="h-10 rounded-[4px] border border-[#00d4ff]/25 bg-[#00d4ff]/[0.08]" />
            <span className="h-10 rounded-[4px] border border-white/[0.06] bg-white/[0.03]" />
          </motion.div>
        </div>
      </motion.div>
      <motion.div
        className="absolute bottom-10 right-10 rounded-[2px] border border-[#00d4ff]/20 bg-[#061120]/90 px-3 py-2 backdrop-blur-md"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <p className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.2em] text-[#00d4ff]/80">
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
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_40%_25%,rgba(0,212,255,0.1),transparent_55%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 ft-arch-grid opacity-30" aria-hidden />
      <MobileProductVisual eyebrow={eyebrow} />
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

export function MEEngagements() {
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
