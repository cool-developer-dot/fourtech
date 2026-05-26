"use client";

import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { whyPillars } from "@/lib/careers-data";
import { WorkContainer, WorkEyebrow, WorkRule } from "@/components/work/ui/WorkContainer";

export function CareersWhy() {
  return (
    <section
      className="relative border-t border-white/[0.04] py-24 sm:py-32 md:py-40"
      aria-labelledby="careers-why-heading"
    >
      <div className="pointer-events-none absolute inset-0 ft-arch-grid opacity-[0.08]" aria-hidden />
      <WorkContainer>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <FadeUp className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <WorkEyebrow>Why FourTech</WorkEyebrow>
            <h2
              id="careers-why-heading"
              className="mt-5 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]"
            >
              We hire exceptional people to build consequential technology.
            </h2>
            <WorkRule className="mt-8 max-w-[10rem]" />
            <p className="mt-8 max-w-[34ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.8] text-[#b8c0cc]">
              Our philosophy is simple: small teams, high standards, and work that matters to the
              organisations we serve.
            </p>
          </FadeUp>

          <Stagger className="lg:col-span-8" stagger={0.08}>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[3px] border border-white/[0.06] bg-white/[0.06] sm:grid-cols-2">
              {whyPillars.map((pillar, i) => (
                <StaggerItem key={pillar.title}>
                  <div className="flex h-full flex-col bg-[#06132b] p-8 md:p-10">
                    <span className="font-[family-name:var(--font-editorial),Georgia,serif] text-3xl leading-none text-[#00d4ff]/20">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-6 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(1.2rem,2vw,1.5rem)] font-normal tracking-[-0.02em] text-[#f4f0e8]">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.75] text-[#94a3b8]">
                      {pillar.body}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </Stagger>
        </div>
      </WorkContainer>
    </section>
  );
}
