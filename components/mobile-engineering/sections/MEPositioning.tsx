"use client";

import { FadeUp } from "@/components/ui/FadeUp";
import {
  Eyebrow,
  GoldRuleH,
  GoldRuleV,
  SectionAtmosphere,
  SectionContainer,
} from "@/components/web-engineering/ui/SectionAtmosphere";

export function MEPositioning() {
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
                Mobile is where trust is won — or lost in seconds.
              </h2>
            </FadeUp>

            <FadeUp delay={0.1} className="mt-10 space-y-6">
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.82] tracking-[0.012em] text-[#b8c0cc]">
                Most consultancies treat mobile as a companion channel. We treat it as
                the primary surface where customers authenticate, transact, and form
                lasting impressions — engineered with the same architectural gravity
                as any enterprise platform.
              </p>
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.82] tracking-[0.012em] text-[#b8c0cc]">
                Our practice pairs senior mobile architects with engineers who have
                shipped under App Store scrutiny, offline constraints, and the
                operational reality of millions of sessions. Every engagement begins
                with clarity on data boundaries, release cadence, and the cost of
                platform divergence.
              </p>
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.82] tracking-[0.012em] text-[#b8c0cc]">
                We do not optimise for feature parity slides. We optimise for cold
                starts that feel instant, crashes that never reach your users, and
                the product leader who needs confidence in production — not applause
                in a demo room.
              </p>
            </FadeUp>

            <FadeUp delay={0.18} className="mt-12">
              <GoldRuleH className="max-w-[12rem]" />
              <p className="mt-6 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] uppercase tracking-[0.32em] text-[#00d4ff]/90">
                Built for products measured in retention
              </p>
            </FadeUp>
          </div>
        </div>
      </SectionContainer>
    </SectionAtmosphere>
  );
}
