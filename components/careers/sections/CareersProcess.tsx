"use client";

import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { hiringSteps } from "@/lib/careers-data";
import { WorkContainer, WorkEyebrow, WorkRule } from "@/components/work/ui/WorkContainer";

export function CareersProcess() {
  return (
    <section
      className="relative border-t border-white/[0.04] py-24 sm:py-32 md:py-40"
      aria-labelledby="careers-process-heading"
    >
      <WorkContainer>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <FadeUp className="lg:col-span-4">
            <WorkEyebrow>Hiring process</WorkEyebrow>
            <h2
              id="careers-process-heading"
              className="mt-5 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,3.5vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#f4f0e8]"
            >
              A deliberate path to mutual confidence.
            </h2>
            <WorkRule className="mt-8 max-w-[10rem]" />
            <p className="mt-8 max-w-[32ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.8] text-[#b8c0cc]">
              We respect your time. Every stage has a purpose — to understand how you think, build,
              and elevate the teams around you.
            </p>
          </FadeUp>

          <div className="relative lg:col-span-8">
            <div
              className="pointer-events-none absolute left-[7px] top-3 bottom-3 hidden w-px bg-gradient-to-b from-[#00d4ff]/55 via-[#00d4ff]/20 to-transparent sm:left-[9px] lg:block"
              aria-hidden
            />
            <Stagger className="flex flex-col gap-12 lg:gap-14" stagger={0.1}>
              {hiringSteps.map((step) => (
                <StaggerItem key={step.step}>
                  <div className="relative flex gap-8 sm:gap-10">
                    <div className="relative z-10 flex shrink-0 flex-col items-center">
                      <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-[#00d4ff]/50 bg-[#06132b] shadow-[0_0_0_4px_rgba(6,19,43,0.95)] sm:h-5 sm:w-5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00d4ff]" />
                      </span>
                    </div>
                    <div className="min-w-0 flex-1 border-b border-white/[0.06] pb-12 last:border-b-0 last:pb-0">
                      <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.32em] text-[#64748b]">
                        Step {step.step}
                      </p>
                      <h3 className="mt-3 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(1.35rem,2.2vw,1.75rem)] font-normal tracking-[-0.02em] text-[#f4f0e8]">
                        {step.title}
                      </h3>
                      <p className="mt-4 max-w-[48ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.75] text-[#b8c0cc]">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </WorkContainer>
    </section>
  );
}
