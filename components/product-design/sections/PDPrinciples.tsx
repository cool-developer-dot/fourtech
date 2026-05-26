"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import {
  Eyebrow,
  GoldRuleH,
  SectionAtmosphere,
  SectionContainer,
} from "@/components/web-engineering/ui/SectionAtmosphere";

const principles = [
  {
    title: "Clarity",
    body: "Every screen earns its complexity. Hierarchy, language, and layout work together so users understand what to do — and why — without instruction.",
  },
  {
    title: "Systems Thinking",
    body: "Patterns repeat with purpose. Tokens, components, and rules scale across products so teams move fast without fragmenting the experience.",
  },
  {
    title: "Accessibility",
    body: "Inclusive design is not a checklist — it is a baseline. Contrast, focus, motion, and semantics are engineered into every deliverable from the start.",
  },
  {
    title: "Consistency",
    body: "Coherence builds trust. Visual and interaction language stays aligned across surfaces, teams, and years of product evolution.",
  },
] as const;

function PrincipleCard({
  title,
  body,
}: (typeof principles)[number]) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[3px] border border-white/[0.07] bg-white/[0.025] p-8 backdrop-blur-md md:min-h-[240px] md:p-10"
      whileHover={
        reduce
          ? undefined
          : {
              y: -3,
              boxShadow:
                "0 0 0 1px rgba(0,212,255,0.14), 0 32px 64px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
            }
      }
      transition={{ type: "spring", stiffness: 280, damping: 28 }}
    >
      <span
        className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-[#00d4ff]/0 transition-[border-color] duration-500 group-hover:border-[#00d4ff]/45"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r border-b border-[#00d4ff]/0 transition-[border-color] duration-500 group-hover:border-[#00d4ff]/45"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(0,212,255,0.06), transparent 60%)",
        }}
        aria-hidden
      />
      <h3 className="relative z-10 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.05] tracking-[-0.03em] text-[#f4f0e8]">
        {title}
      </h3>
      <p className="relative z-10 mt-8 max-w-[36ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.78] tracking-[0.015em] text-[#b8c0cc]">
        {body}
      </p>
    </motion.div>
  );
}

export function PDPrinciples() {
  return (
    <SectionAtmosphere
      id="principles"
      className="scroll-mt-[88px] border-t border-white/[0.04] py-24 sm:py-28 md:py-32 lg:py-40"
      gridOpacity={0.24}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(0,212,255,0.04),transparent_58%)]"
        aria-hidden
      />
      <SectionContainer>
        <FadeUp>
          <Eyebrow>Design leadership</Eyebrow>
          <h2 className="mt-4 max-w-[18ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4.2vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]">
            Design Principles
          </h2>
          <GoldRuleH className="mt-6 max-w-[14rem]" />
          <p className="mt-8 max-w-[48ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.75] text-[#b8c0cc]">
            The convictions that guide every engagement — mature, intentional, and
            built for institutions that cannot afford ambiguity.
          </p>
        </FadeUp>

        <Stagger
          className="relative mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-20 lg:gap-8"
          stagger={0.1}
        >
          {principles.map((p) => (
            <StaggerItem key={p.title}>
              <PrincipleCard {...p} />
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
