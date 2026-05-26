"use client";

import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { workOutcomes } from "@/lib/work-data";
import { WorkContainer, WorkEyebrow, WorkRule } from "../ui/WorkContainer";

export function WorkOutcomes() {
  return (
    <section
      className="relative border-t border-white/[0.04] py-24 sm:py-32 md:py-40"
      aria-labelledby="work-outcomes-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,212,255,0.06),transparent_55%)]"
        aria-hidden
      />
      <WorkContainer>
        <FadeUp className="max-w-[40rem]">
          <WorkEyebrow>Capability outcomes</WorkEyebrow>
          <h2
            id="work-outcomes-heading"
            className="mt-5 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]"
          >
            Impact that withstands board-level scrutiny.
          </h2>
          <WorkRule className="mt-8 max-w-[10rem]" />
        </FadeUp>

        <Stagger className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[3px] border border-white/[0.06] bg-white/[0.06] sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {workOutcomes.map((outcome) => (
            <StaggerItem key={outcome.label}>
              <div className="flex h-full flex-col justify-between bg-[#06132b] p-8 md:p-10">
                <p className="font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2.75rem,6vw,4.5rem)] font-normal tabular-nums leading-none tracking-[-0.03em] text-[#f4f0e8]">
                  <AnimatedMetric
                    value={outcome.value}
                    suffix={outcome.suffix}
                    decimals={outcome.decimals}
                    max={"max" in outcome ? outcome.max : undefined}
                  />
                </p>
                <p className="mt-8 max-w-[22ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[12px] leading-[1.7] tracking-[0.04em] text-[#94a3b8]">
                  {outcome.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </WorkContainer>
    </section>
  );
}
