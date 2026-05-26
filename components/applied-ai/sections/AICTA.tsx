"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FadeUp } from "@/components/ui/FadeUp";
import {
  GoldRuleH,
  SectionAtmosphere,
  SectionContainer,
} from "@/components/web-engineering/ui/SectionAtmosphere";

export function AICTA() {
  const reduce = useReducedMotion();

  return (
    <SectionAtmosphere
      className="border-t border-white/[0.04] py-32 sm:py-36 md:py-44 lg:py-52"
      gridOpacity={0.25}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,212,255,0.06),transparent_55%)]"
        aria-hidden
      />
      {!reduce ? (
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-40"
          animate={{ opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 40% at 50% 80%, rgba(30,58,138,0.08), transparent)",
          }}
          aria-hidden
        />
      ) : null}

      <SectionContainer>
        <div className="mx-auto max-w-[52rem] text-center">
          <FadeUp>
            <GoldRuleH className="mx-auto max-w-[6rem]" />
            <h2 className="mt-12 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2.25rem,5vw,4rem)] font-normal leading-[1.05] tracking-[-0.02em] text-[#f4f0e8]">
              Ready to deploy intelligence with discipline?
            </h2>
            <p className="mx-auto mt-8 max-w-[42ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.78] text-[#b8c0cc]">
              Speak with our Applied AI practice leads about your use cases, your
              governance requirements, and the outcomes your organisation cannot
              compromise on.
            </p>
          </FadeUp>

          <FadeUp
            delay={0.12}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5"
          >
            <motion.a
              href="/#contact"
              className="group relative inline-flex min-h-[44px] items-center justify-center overflow-hidden rounded-[3px] bg-gradient-to-b from-[#00d4ff] via-[#00b8e0] to-[#0088b8] px-8 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9.5px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_0_1px_rgba(0,212,255,0.4),0_14px_48px_rgba(0,212,255,0.48),inset_0_1px_0_rgba(255,255,255,0.15)]"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="pointer-events-none absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/18 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[100%]" />
              <span className="relative z-10">BEGIN A CONVERSATION</span>
            </motion.a>
            <MagneticButton href="/#work">VIEW SELECTED WORK</MagneticButton>
          </FadeUp>

          <FadeUp delay={0.2} className="mt-16">
            <GoldRuleH className="mx-auto max-w-[4rem] opacity-60" />
          </FadeUp>
        </div>
      </SectionContainer>
    </SectionAtmosphere>
  );
}
