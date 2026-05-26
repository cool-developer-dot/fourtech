"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { FadeUp } from "@/components/ui/FadeUp";

const caseStudies = [
  {
    eyebrow: "Regulated infrastructure",
    title: "A clearing platform rebuilt for throughput and audit certainty.",
    lede: "We replaced brittle integrations with a contract-first architecture, unified observability, and a release discipline that matched the risk profile of the institution.",
    metric: { value: 40, suffix: "%", decimals: 0, max: 100 },
    metricLabel: "Reduction in incident‑class defects (YoY)",
    align: "left" as const,
    image: "/work/work-regulated-infrastructure.png",
    imageAlt: "Secure financial data center infrastructure with institutional lighting",
  },
  {
    eyebrow: "National operator",
    title: "Mobile field operations orchestrated across disconnected networks.",
    lede: "Offline resilience, cryptographic device trust, and a design system that carried operational clarity into high‑pressure environments.",
    metric: { value: 60, suffix: "%", decimals: 0, max: 100 },
    metricLabel: "Faster cycle time on critical workflows",
    align: "right" as const,
    image: "/work/work-national-operator.png",
    imageAlt: "Field engineer using rugged tablet at remote telecommunications infrastructure",
  },
  {
    eyebrow: "Enterprise SaaS",
    title: "Adoption lifted through restraint — not novelty.",
    lede: "We reframed onboarding, tightened IA, and instrumented product telemetry so leadership could see truth, not theatre.",
    metric: { value: 4.8, suffix: "", decimals: 1, max: 5 },
    metricLabel: "Weighted satisfaction across executive sponsors",
    align: "left" as const,
    image: "/work/work-enterprise-saas.png",
    imageAlt: "Executive reviewing SaaS analytics on a laptop in a refined office",
  },
] as const;

function CaseStudy({
  eyebrow,
  title,
  lede,
  metric,
  metricLabel,
  align,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  metric: { value: number; suffix?: string; decimals?: number; max?: number };
  metricLabel: string;
  align: "left" | "right";
  image: string;
  imageAlt: string;
}) {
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
      className={`group/visual relative aspect-[4/3] w-full overflow-hidden rounded-[3px] border border-white/[0.08] bg-[#06132b] shadow-[0_32px_80px_rgba(0,0,0,0.5)] ${align === "left" ? "lg:order-2" : "lg:order-1"}`}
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
    <div className={`flex flex-col justify-center ${align === "left" ? "lg:order-1" : "lg:order-2"}`}>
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

export function Work() {
  return (
    <section
      id="work"
      className="relative scroll-mt-[88px] px-4 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-36 xl:px-12 2xl:px-16"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/25 to-transparent" />
      <div className="mx-auto max-w-[1400px]">
        <FadeUp>
          <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.42em] text-[#00d4ff]">
            Selected work
          </p>
          <h2 className="mt-4 max-w-[20ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4.2vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]">
            Outcomes measured in years, not sprints.
          </h2>
        </FadeUp>

        <div className="mt-20 flex flex-col gap-24 lg:mt-28 lg:gap-32">
          {caseStudies.map((study) => (
            <CaseStudy key={study.eyebrow} {...study} />
          ))}
        </div>
      </div>
    </section>
  );
}
