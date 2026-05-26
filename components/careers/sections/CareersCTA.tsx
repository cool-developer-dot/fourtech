"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FadeUp } from "@/components/ui/FadeUp";
import { useHydrationSafeReducedMotion } from "@/components/ui/useHydrationSafeMotion";
import { WorkContainer, WorkEyebrow, WorkRule } from "@/components/work/ui/WorkContainer";

const ease = [0.22, 1, 0.36, 1] as const;

export function CareersCTA() {
  const reduce = useHydrationSafeReducedMotion();

  return (
    <section
      className="relative border-t border-white/[0.04] py-28 sm:py-36 md:py-44"
      aria-labelledby="careers-cta-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,212,255,0.08),transparent_60%)]"
        aria-hidden
      />
      <WorkContainer>
        <FadeUp className="relative mx-auto max-w-[56rem] text-center">
          <WorkEyebrow>Apply</WorkEyebrow>
          <h2
            id="careers-cta-heading"
            className="mt-6 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2.25rem,5.5vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#f4f0e8]"
          >
            This is where exceptional people build meaningful technology.
          </h2>
          <WorkRule className="mx-auto mt-10 max-w-[12rem]" />
          <p className="mx-auto mt-10 max-w-[44ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.8] text-[#b8c0cc]">
            If your best work happens in rooms with real stakes, we would like to hear from you —
            even when your ideal role is not listed above.
          </p>

          <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <motion.div whileHover={reduce ? undefined : { y: -2 }} transition={{ duration: 0.28, ease }}>
              <Link
                href="/#contact"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-[3px] bg-gradient-to-b from-[#00d4ff] via-[#00b8e0] to-[#0088b8] px-8 py-3.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-[0_0_0_1px_rgba(0,212,255,0.38),0_14px_44px_rgba(0,212,255,0.35)]"
              >
                <span className="pointer-events-none absolute inset-0 translate-x-[-120%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%]" />
                <span className="relative z-10">Submit your profile</span>
              </Link>
            </motion.div>
            <motion.div whileHover={reduce ? undefined : { y: -2 }} transition={{ duration: 0.28, ease }}>
              <Link
                href="#roles"
                className="inline-flex items-center justify-center rounded-[3px] border border-white/[0.12] bg-white/[0.03] px-8 py-3.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e2e8f0] transition-colors hover:border-[#00d4ff]/35 hover:text-white"
              >
                View open roles
              </Link>
            </motion.div>
          </div>
        </FadeUp>
      </WorkContainer>
    </section>
  );
}
