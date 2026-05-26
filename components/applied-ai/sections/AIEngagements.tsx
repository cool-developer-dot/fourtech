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
    eyebrow: "Global insurer",
    title: "Claims intelligence deployed under regulatory oversight.",
    lede: "RAG over policy corpora with citation fidelity, human review queues, and evaluation suites that satisfied internal model risk committees before production rollout.",
    metric: { value: 60, suffix: "%", decimals: 0, max: 100 },
    metricLabel: "Reduction in manual document review time",
    align: "left" as const,
  },
  {
    eyebrow: "Enterprise SaaS",
    title: "Support automation with production-grade latency.",
    lede: "Hybrid retrieval, prompt versioning, and cost-aware routing delivered sub-two-second responses at scale — with full traceability for every customer interaction.",
    metric: { value: 2, suffix: "s", decimals: 0, max: 10, prefix: "<" },
    metricLabel: "p95 response latency at peak load",
    align: "right" as const,
  },
  {
    eyebrow: "Financial services",
    title: "Knowledge assistant governed for compliance teams.",
    lede: "Grounded answers with access controls, audit logs, and continuous eval coverage that gave legal and compliance leadership confidence to expand usage.",
    metric: { value: 95, suffix: "%", decimals: 0, max: 100 },
    metricLabel: "Evaluation coverage across critical workflows",
    align: "left" as const,
  },
];

function AISystemsVisual({ eyebrow }: { eyebrow: string }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative flex h-full w-full items-center justify-center p-8">
      <motion.div
        className="relative w-[min(88%,360px)] rounded-[3px] border border-white/[0.08] bg-[#020a14]/90 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-4 h-px w-10 bg-gradient-to-r from-[#00d4ff]/80 to-transparent" />
        <p className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.22em] text-[#00d4ff]/80">
          Inference pipeline
        </p>
        <div className="mt-5 space-y-3">
          {["Retrieve", "Reason", "Validate", "Respond"].map((step, i) => (
            <motion.div
              key={step}
              className="flex items-center gap-3 rounded-[2px] border border-white/[0.06] bg-white/[0.02] px-3 py-2"
              initial={reduce ? false : { opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <span className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[9px] text-[#00d4ff]/70">
                0{i + 1}
              </span>
              <span className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] text-[#f4f0e8]/90">
                {step}
              </span>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.24em] text-[#b8c0cc]/70">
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
      <AISystemsVisual eyebrow={eyebrow} />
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
              prefix={"prefix" in metric ? metric.prefix : ""}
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

export function AIEngagements() {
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
