"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { FadeUp } from "@/components/ui/FadeUp";
import {
  Eyebrow,
  SectionAtmosphere,
  SectionContainer,
} from "../ui/SectionAtmosphere";

const engagements = [
  {
    eyebrow: "Financial services",
    title: "Core banking portal modernised without downtime.",
    lede: "We delivered a strangler migration across twelve integration surfaces, unified authentication, and a design system that satisfied both brand and compliance reviewers.",
    metric: { value: 40, suffix: "%", decimals: 0, max: 100 },
    metricLabel: "Faster time-to-release on regulated features",
    align: "left" as const,
    image: "/practices/web-engineering/engagements/we-engagement-financial.png",
    imageAlt: "Modern core banking portal and secure financial technology infrastructure",
  },
  {
    eyebrow: "Healthcare network",
    title: "Patient scheduling scaled to national demand.",
    lede: "Event-driven architecture, HIPAA-aligned audit trails, and edge caching reduced latency for rural clinics on constrained networks.",
    metric: { value: 60, suffix: "%", decimals: 0, max: 100 },
    metricLabel: "Reduction in booking abandonment",
    align: "right" as const,
    image: "/practices/web-engineering/engagements/we-engagement-healthcare.png",
    imageAlt: "National healthcare patient scheduling and connected care systems",
  },
  {
    eyebrow: "Enterprise SaaS",
    title: "Platform reliability elevated to institutional grade.",
    lede: "SLO frameworks, incident response playbooks, and observability standards that gave leadership confidence during peak acquisition traffic.",
    metric: { value: 99.9, suffix: "%", decimals: 1, max: 100 },
    metricLabel: "Uptime across twelve-month window",
    align: "left" as const,
    image: "/practices/web-engineering/engagements/we-engagement-saas.png",
    imageAlt: "Enterprise SaaS platform reliability and observability operations",
  },
] as const;

function EngagementCard({
  eyebrow,
  title,
  lede,
  metric,
  metricLabel,
  align,
  image,
  imageAlt,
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
    reduce ? ["0%", "0%"] : ["-5%", "5%"],
  );

  const visual = (
    <motion.div
      style={{ y: parallaxY }}
      className={`group/visual relative aspect-[4/3] w-full overflow-hidden rounded-[3px] border border-white/[0.08] bg-[#06132b] shadow-[0_32px_80px_rgba(0,0,0,0.5)] ${
        align === "left" ? "lg:order-2" : "lg:order-1"
      }`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover object-center transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/visual:scale-[1.04] group-hover/visual:brightness-[1.05] group-hover/visual:saturate-[1.08]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06132b]/95 via-[#06132b]/25 to-[#06132b]/10" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,212,255,0.12),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.05)_50%,transparent_65%)] opacity-80 mix-blend-soft-light" />
      <div className="absolute bottom-8 left-8 right-8 z-10 border-t border-[#00d4ff]/25 pt-4 backdrop-blur-[2px]">
        <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.28em] text-[#e8edf5]/90">
          {eyebrow}
        </p>
      </div>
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

export function WEEngagements() {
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
