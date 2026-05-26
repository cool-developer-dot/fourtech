"use client";

import { FadeUp } from "@/components/ui/FadeUp";
import {
  Eyebrow,
  GoldRuleH,
  GoldRuleV,
  SectionAtmosphere,
  SectionContainer,
} from "@/components/web-engineering/ui/SectionAtmosphere";

export function PDPositioning() {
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
                Product design is judgment made visible — and accountable.
              </h2>
            </FadeUp>

            <FadeUp delay={0.1} className="mt-10 space-y-6">
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.82] tracking-[0.012em] text-[#b8c0cc]">
                Most agencies treat design as surface polish applied after decisions are
                made. We treat it as a strategic discipline that shapes architecture,
                narrative, and the daily experience of people who depend on your product.
              </p>
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.82] tracking-[0.012em] text-[#b8c0cc]">
                Our practice pairs design directors with researchers and systems thinkers
                who have shipped for regulated industries, complex workflows, and brands
                that cannot afford inconsistency. Every engagement begins with clarity on
                users, constraints, and the cost of change — then proceeds with the
                restraint that keeps products legible at scale.
              </p>
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.82] tracking-[0.012em] text-[#b8c0cc]">
                We do not optimise for portfolio spectacle. We optimise for the operator
                who completes a task under pressure, the executive who needs coherence
                across surfaces, and the engineer who inherits a system they can implement
                without guesswork.
              </p>
            </FadeUp>

            <FadeUp delay={0.18} className="mt-12">
              <GoldRuleH className="max-w-[12rem]" />
              <p className="mt-6 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] uppercase tracking-[0.32em] text-[#00d4ff]/90">
                Built for products measured in adoption
              </p>
            </FadeUp>
          </div>
        </div>
      </SectionContainer>
    </SectionAtmosphere>
  );
}
