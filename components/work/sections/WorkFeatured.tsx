"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { FadeUp } from "@/components/ui/FadeUp";
import { featuredCaseStudies } from "@/lib/work-data";
import { ImagePanel } from "../ui/ImagePanel";
import { WorkContainer, WorkEyebrow, WorkRule } from "../ui/WorkContainer";

function FeaturedPanel({
  study,
  priority,
}: {
  study: (typeof featuredCaseStudies)[number];
  priority?: boolean;
}) {
  const reduce = useReducedMotion();

  const copy = (
    <div
      className={`flex flex-col justify-center ${
        study.align === "left" ? "lg:order-1" : "lg:order-2"
      }`}
    >
      <FadeUp>
        <div className="flex items-baseline gap-4">
          <span className="font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2.5rem,5vw,4rem)] leading-none text-[#00d4ff]/20">
            {study.index}
          </span>
          <WorkEyebrow>{study.categoryLabel}</WorkEyebrow>
        </div>
        <p className="mt-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] uppercase tracking-[0.28em] text-[#94a3b8]">
          {study.client}
        </p>
        <h2 className="mt-6 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#f4f0e8]">
          {study.title}
        </h2>
        <WorkRule className="mt-8 max-w-[12rem]" />
        <p className="mt-8 max-w-[50ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.8] text-[#b8c0cc]">
          {study.narrative}
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {study.capabilities.map((cap) => (
            <li key={cap}>
              <span className="inline-flex rounded-full border border-[#00d4ff]/18 bg-white/[0.03] px-3 py-1 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] font-medium uppercase tracking-[0.16em] text-[#00d4ff]/90">
                {cap}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-14 border-t border-[#00d4ff]/15 pt-10">
          <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.26em] text-[#94a3b8]">
            {study.metric.label}
          </p>
          <p className="mt-3 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(3rem,7vw,5.5rem)] font-normal tabular-nums tracking-[-0.03em] text-[#f4f0e8]">
            <AnimatedMetric
              value={study.metric.value}
              suffix={study.metric.suffix}
              decimals={study.metric.decimals}
              max={study.metric.max}
            />
          </p>
        </div>
        <motion.div
          className="mt-10"
          whileHover={reduce ? undefined : { x: 4 }}
          transition={{ duration: 0.28 }}
        >
          <Link
            href="#archive"
            className="group inline-flex items-center gap-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f4f0e8]/90 transition-colors hover:text-[#00d4ff]"
          >
            <span className="h-px w-8 bg-[#00d4ff]/60 transition-all group-hover:w-12" />
            View related work
          </Link>
        </motion.div>
      </FadeUp>
    </div>
  );

  const visual = (
    <div
      className={`relative ${
        study.align === "left" ? "lg:order-2" : "lg:order-1"
      }`}
    >
      <ImagePanel
        src={study.image}
        alt={study.imageAlt}
        eyebrow={study.client}
        priority={priority}
        className="aspect-[4/3] w-full lg:aspect-[5/4]"
      />
    </div>
  );

  return (
    <article className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
      {study.align === "left" ? (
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
    </article>
  );
}

export function WorkFeatured() {
  return (
    <section
      id="featured"
      className="relative scroll-mt-[88px] border-t border-white/[0.04] py-24 sm:py-32 md:py-40"
      aria-labelledby="work-featured-heading"
    >
      <div className="pointer-events-none absolute inset-0 ft-arch-grid opacity-[0.1]" aria-hidden />
      <WorkContainer>
        <FadeUp>
          <WorkEyebrow>Featured engagements</WorkEyebrow>
          <h2
            id="work-featured-heading"
            className="mt-5 max-w-[18ch] font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2.25rem,4.5vw,4rem)] font-normal leading-[1.05] tracking-[-0.02em] text-[#f4f0e8]"
          >
            Outcomes measured in years, not sprints.
          </h2>
        </FadeUp>

        <div className="mt-20 flex flex-col gap-28 lg:mt-28 lg:gap-36">
          {featuredCaseStudies.map((study, i) => (
            <FeaturedPanel key={study.id} study={study} priority={i === 0} />
          ))}
        </div>
      </WorkContainer>
    </section>
  );
}
