"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import {
  Eyebrow,
  GoldRuleH,
  SectionAtmosphere,
  SectionContainer,
} from "@/components/web-engineering/ui/SectionAtmosphere";

const metrics = [
  {
    label: "Latency",
    value: 2,
    suffix: "s",
    decimals: 0,
    max: 10,
    prefix: "<",
    sub: "p95 end-to-end response under production load",
  },
  {
    label: "Retrieval Accuracy",
    value: 95,
    suffix: "%",
    decimals: 0,
    max: 100,
    prefix: "",
    sub: "Grounded answer fidelity on golden eval sets",
  },
  {
    label: "Evaluation Coverage",
    value: 97,
    suffix: "%",
    decimals: 0,
    max: 100,
    prefix: "",
    sub: "Critical workflows under continuous automated eval",
  },
  {
    label: "Operational Cost Reduction",
    value: 60,
    suffix: "%",
    decimals: 0,
    max: 100,
    prefix: "",
    sub: "Inference and manual processing cost vs. baseline",
  },
] as const;

function MetricBlock({
  label,
  value,
  suffix,
  decimals,
  max,
  prefix,
  sub,
}: (typeof metrics)[number]) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="group relative flex flex-col border-t border-[#00d4ff]/20 pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-10 first:md:border-l-0 first:md:pl-0"
      whileHover={reduce ? undefined : { y: -2 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.32em] text-[#00d4ff]">
        {label}
      </p>
      <p className="mt-5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2.75rem,6vw,4.5rem)] font-normal tabular-nums leading-none tracking-[-0.03em] text-[#f4f0e8]">
        <AnimatedMetric
          value={value}
          suffix={suffix}
          prefix={prefix}
          decimals={decimals}
          max={max}
        />
      </p>
      <p className="mt-4 max-w-[28ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[12px] leading-[1.7] text-[#b8c0cc]">
        {sub}
      </p>
      <div
        className="pointer-events-none absolute -inset-4 rounded-[3px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, rgba(0,212,255,0.06), transparent 70%)",
        }}
        aria-hidden
      />
    </motion.div>
  );
}

export function AIEvaluation() {
  const reduce = useReducedMotion();

  return (
    <SectionAtmosphere
      id="evaluation"
      className="scroll-mt-[88px] border-t border-white/[0.04] py-24 sm:py-28 md:py-32 lg:py-40"
      gridOpacity={0.24}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,212,255,0.04),transparent_60%)]"
        aria-hidden
      />
      <SectionContainer>
        <FadeUp>
          <Eyebrow>Production reliability</Eyebrow>
          <h2 className="mt-4 max-w-[24ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4.2vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]">
            Evaluation & Observability
          </h2>
          <GoldRuleH className="mt-6 max-w-[14rem]" />
          <p className="mt-8 max-w-[48ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.75] text-[#b8c0cc]">
            The metrics we instrument before and after deployment — because
            intelligence without measurement is liability.
          </p>
        </FadeUp>

        {!reduce ? (
          <motion.div
            className="pointer-events-none absolute right-[8%] top-[20%] h-32 w-32 rounded-full bg-[#00d4ff]/[0.04] blur-3xl"
            animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.08, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          />
        ) : null}

        <Stagger
          className="relative mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8"
          stagger={0.1}
        >
          {metrics.map((m) => (
            <StaggerItem key={m.label}>
              <MetricBlock {...m} />
            </StaggerItem>
          ))}
        </Stagger>

        <FadeUp delay={0.2} className="mt-20 flex justify-center lg:mt-24">
          <GoldRuleH className="max-w-[min(100%,480px)]" />
        </FadeUp>
      </SectionContainer>
    </SectionAtmosphere>
  );
}
