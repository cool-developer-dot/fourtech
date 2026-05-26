"use client";

import { motion } from "framer-motion";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { useHydrationSafeReducedMotion } from "@/components/ui/useHydrationSafeMotion";
import { cultureStandards } from "@/lib/careers-data";
import { WorkContainer, WorkEyebrow, WorkRule } from "@/components/work/ui/WorkContainer";

export function CareersCulture() {
  const reduce = useHydrationSafeReducedMotion();

  return (
    <section
      className="relative border-t border-white/[0.04] py-24 sm:py-32 md:py-40"
      aria-labelledby="careers-culture-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,212,255,0.05),transparent_55%)]"
        aria-hidden
      />
      <WorkContainer>
        <FadeUp className="max-w-[40rem]">
          <WorkEyebrow>Culture & standards</WorkEyebrow>
          <h2
            id="careers-culture-heading"
            className="mt-5 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]"
          >
            Mature, disciplined, and elite by design.
          </h2>
          <WorkRule className="mt-8 max-w-[10rem]" />
        </FadeUp>

        <Stagger className="mt-16 grid grid-cols-1 gap-5 lg:mt-20 lg:grid-cols-2 lg:gap-6" stagger={0.07}>
          {cultureStandards.map((item, i) => (
            <StaggerItem key={item.title}>
              <motion.div
                className="group relative overflow-hidden rounded-[3px] border border-white/[0.07] bg-white/[0.025] p-8 backdrop-blur-md md:p-10"
                whileHover={
                  reduce
                    ? undefined
                    : {
                        y: -3,
                        boxShadow:
                          "0 0 0 1px rgba(0,212,255,0.12), 0 28px 64px rgba(0,0,0,0.4)",
                      }
                }
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
              >
                <span
                  className="pointer-events-none absolute left-0 top-0 h-px w-0 bg-gradient-to-r from-[#00d4ff]/70 to-transparent transition-all duration-500 group-hover:w-full"
                  aria-hidden
                />
                <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.32em] text-[#64748b]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(1.2rem,2vw,1.45rem)] font-normal tracking-[-0.02em] text-[#f4f0e8] transition-colors duration-300 group-hover:text-[#7ee8ff]">
                  {item.title}
                </h3>
                <p className="mt-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.75] text-[#b8c0cc]">
                  {item.body}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeUp className="mt-6 lg:col-span-2">
          <motion.div
            className="rounded-[3px] border border-white/[0.06] bg-[#0a1830]/40 p-8 md:p-10 lg:mt-0"
            whileHover={reduce ? undefined : { y: -2 }}
          >
            <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.28em] text-[#00d4ff]">
              Our bar
            </p>
            <p className="mt-4 max-w-[56ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.8] text-[#b8c0cc]">
              We do not optimise for headcount or visibility theatre. We optimise for teams that
              deliver work leadership can defend — in boardrooms, audits, and production.
            </p>
          </motion.div>
        </FadeUp>
      </WorkContainer>
    </section>
  );
}
