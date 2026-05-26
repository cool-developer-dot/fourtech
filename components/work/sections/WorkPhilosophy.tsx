"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { philosophyPillars } from "@/lib/work-data";
import { WorkContainer, WorkEyebrow, WorkRule } from "../ui/WorkContainer";

export function WorkPhilosophy() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative border-t border-white/[0.04] py-24 sm:py-32 md:py-40"
      aria-labelledby="work-philosophy-heading"
    >
      <div className="pointer-events-none absolute inset-0 ft-arch-grid opacity-[0.08]" aria-hidden />
      <WorkContainer>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <FadeUp className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <WorkEyebrow>Collaboration philosophy</WorkEyebrow>
            <h2
              id="work-philosophy-heading"
              className="mt-5 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,3.5vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#f4f0e8]"
            >
              How we partner with serious organisations.
            </h2>
            <WorkRule className="mt-8 max-w-[10rem]" />
            <p className="mt-8 max-w-[32ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.75] text-[#b8c0cc]">
              Mature technology partnerships require clarity at every layer — from
              architecture to executive communication.
            </p>
          </FadeUp>

          <Stagger className="lg:col-span-8" stagger={0.1}>
            {philosophyPillars.map((pillar, i) => (
              <StaggerItem key={pillar.title}>
                <motion.div
                  className="group relative border-t border-white/[0.06] py-10 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-10"
                  whileHover={reduce ? undefined : { x: 4 }}
                  transition={{ duration: 0.32 }}
                >
                  <div className="flex gap-8">
                    <span className="font-[family-name:var(--font-editorial),Georgia,serif] text-[2rem] leading-none text-[#00d4ff]/25">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(1.35rem,2.2vw,1.85rem)] font-normal tracking-[-0.02em] text-[#f4f0e8] transition-colors duration-300 group-hover:text-[#7ee8ff]">
                        {pillar.title}
                      </h3>
                      <p className="mt-4 max-w-[52ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.8] text-[#b8c0cc]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}

            <StaggerItem>
              <div className="mt-6 overflow-hidden rounded-[3px] border border-white/[0.06] bg-white/[0.02] p-8 md:p-10">
                <div className="grid grid-cols-3 gap-4 opacity-60">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-[2px] border border-[#00d4ff]/10 bg-gradient-to-br from-[#0a1830] to-[#06132b]"
                    />
                  ))}
                </div>
                <p className="mt-8 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.28em] text-[#94a3b8]">
                  Connected systems · Shared standards · Executive alignment
                </p>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </WorkContainer>
    </section>
  );
}
