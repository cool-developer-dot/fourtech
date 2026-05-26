"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { workTrust } from "@/lib/work-data";
import { WorkContainer, WorkEyebrow, WorkRule } from "../ui/WorkContainer";

export function WorkTrust() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative border-t border-white/[0.04] py-24 sm:py-32 md:py-40"
      aria-labelledby="work-trust-heading"
    >
      <WorkContainer>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <FadeUp className="lg:col-span-5">
            <WorkEyebrow>Client trust</WorkEyebrow>
            <h2
              id="work-trust-heading"
              className="mt-5 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,3.5vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#f4f0e8]"
            >
              Partnerships built for consequential technology.
            </h2>
            <WorkRule className="mt-8 max-w-[10rem]" />
            <ul className="mt-10 space-y-4">
              {workTrust.partners.map((partner) => (
                <li
                  key={partner}
                  className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] tracking-[0.06em] text-[#b8c0cc]"
                >
                  <span className="mr-3 text-[#00d4ff]/50">—</span>
                  {partner}
                </li>
              ))}
            </ul>
          </FadeUp>

          <div className="lg:col-span-7">
            <FadeUp delay={0.08}>
              <blockquote className="relative rounded-[3px] border border-white/[0.06] bg-white/[0.02] p-8 md:p-12">
                <div
                  className="pointer-events-none absolute left-8 top-8 font-[family-name:var(--font-editorial),Georgia,serif] text-6xl leading-none text-[#00d4ff]/15"
                  aria-hidden
                >
                  “
                </div>
                <p className="relative font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(1.35rem,2.5vw,2rem)] font-normal leading-[1.45] tracking-[-0.01em] text-[#f4f0e8]">
                  {workTrust.testimonial.quote}
                </p>
                <footer className="mt-10 border-t border-[#00d4ff]/15 pt-8">
                  <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] font-medium uppercase tracking-[0.22em] text-[#f4f0e8]">
                    {workTrust.testimonial.attribution}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] uppercase tracking-[0.2em] text-[#94a3b8]">
                    {workTrust.testimonial.context}
                  </p>
                </footer>
              </blockquote>
            </FadeUp>

            <Stagger className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3" stagger={0.06}>
              {workTrust.metrics.map((m) => (
                <StaggerItem key={m.label}>
                  <motion.div
                    className="rounded-[3px] border border-white/[0.06] bg-[#0a1830]/40 px-6 py-8"
                    whileHover={reduce ? undefined : { y: -2 }}
                    transition={{ duration: 0.28 }}
                  >
                    <p className="font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,4vw,2.75rem)] font-normal tracking-[-0.02em] text-[#00d4ff]">
                      {m.value}
                    </p>
                    <p className="mt-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] leading-[1.6] tracking-[0.06em] text-[#94a3b8]">
                      {m.label}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </WorkContainer>
    </section>
  );
}
