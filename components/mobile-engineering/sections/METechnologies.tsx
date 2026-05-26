"use client";

import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { TechLogoCard } from "@/components/web-engineering/ui/TechLogoCard";
import { meTechGroups } from "@/lib/me-tech-logos";
import {
  Eyebrow,
  GoldRuleH,
  SectionAtmosphere,
  SectionContainer,
} from "@/components/web-engineering/ui/SectionAtmosphere";

export function METechnologies() {
  return (
    <SectionAtmosphere
      id="technologies"
      className="scroll-mt-[88px] border-t border-white/[0.04] py-24 sm:py-28 md:py-32 lg:py-40"
      gridOpacity={0.32}
    >
      <SectionContainer>
        <FadeUp>
          <Eyebrow>Stack & standards</Eyebrow>
          <h2 className="mt-4 max-w-[22ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4.2vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]">
            The Technologies We Work In
          </h2>
          <GoldRuleH className="mt-6 max-w-[14rem]" />
          <p className="mt-8 max-w-[48ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.75] text-[#b8c0cc]">
            Production-grade mobile stacks and tooling we deploy daily — selected
            for platform fit, release discipline, and enterprise operability.
          </p>
        </FadeUp>

        <Stagger className="mt-16 space-y-12 lg:mt-20 lg:space-y-14" stagger={0.07}>
          {meTechGroups.map((group) => (
            <StaggerItem key={group.label}>
              <div className="rounded-[3px] border border-white/[0.06] bg-white/[0.02] p-8 backdrop-blur-md md:p-10">
                <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.36em] text-[#00d4ff]">
                  {group.label}
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-4">
                  {group.items.map((item) => (
                    <TechLogoCard key={item.name} {...item} />
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionContainer>
    </SectionAtmosphere>
  );
}
