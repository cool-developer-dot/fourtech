"use client";

import { FadeUp } from "@/components/ui/FadeUp";
import {
  Eyebrow,
  GoldRuleH,
  GoldRuleV,
  SectionAtmosphere,
  SectionContainer,
} from "@/components/web-engineering/ui/SectionAtmosphere";

export function AIPositioning() {
  return (
    <SectionAtmosphere
      className="scroll-mt-[88px] py-24 sm:py-28 md:py-32 lg:py-40"
      gridOpacity={0.22}
    >
      <SectionContainer>
        <div className="relative grid grid-cols-1 gap-16 lg:grid-cols-[auto_1fr] lg:gap-20 xl:gap-28">
          <div className="hidden lg:flex lg:justify-center">
            <GoldRuleV className="h-[min(420px,50vh)]" />
          </div>

          <div className="relative max-w-[42rem] lg:max-w-[36rem] xl:max-w-[40rem]">
            <GoldRuleV className="absolute -left-6 top-2 hidden h-24 lg:block" />

            <FadeUp>
              <Eyebrow>Practice philosophy</Eyebrow>
              <h2 className="mt-5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#f4f0e8]">
                Intelligence is a system — not a feature flag.
              </h2>
            </FadeUp>

            <FadeUp delay={0.1} className="mt-10 space-y-6">
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.82] tracking-[0.012em] text-[#b8c0cc]">
                Most organisations experiment with models in isolation. We embed
                artificial intelligence into operational workflows with the same
                architectural discipline applied to payments, identity, and core
                platforms — bounded, observable, and accountable.
              </p>
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.82] tracking-[0.012em] text-[#b8c0cc]">
                Our practice pairs applied researchers with engineers who have shipped
                LLM systems under regulatory scrutiny, cost constraints, and the
                expectation of measurable outcomes. Every engagement begins with
                evaluation design — then proceeds with retrieval architecture, guardrails,
                and the restraint that keeps systems legible to auditors and operators.
              </p>
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.82] tracking-[0.012em] text-[#b8c0cc]">
                We do not optimise for demo-day astonishment. We optimise for the
                compliance officer who reviews the trail, the operator who monitors
                drift, and the executive who needs truth in production — not theatre
                in a sandbox.
              </p>
            </FadeUp>

            <FadeUp delay={0.18} className="mt-12">
              <GoldRuleH className="max-w-[12rem]" />
              <p className="mt-6 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] uppercase tracking-[0.32em] text-[#00d4ff]/90">
                Built for institutions that govern what they deploy
              </p>
            </FadeUp>
          </div>
        </div>
      </SectionContainer>
    </SectionAtmosphere>
  );
}
