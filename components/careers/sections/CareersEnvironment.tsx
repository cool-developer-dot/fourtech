"use client";

import Image from "next/image";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { environmentPanels } from "@/lib/careers-data";
import { WorkContainer, WorkEyebrow, WorkRule } from "@/components/work/ui/WorkContainer";

export function CareersEnvironment() {
  return (
    <section
      className="relative border-t border-white/[0.04] py-24 sm:py-32 md:py-40"
      aria-labelledby="careers-environment-heading"
    >
      <div className="pointer-events-none absolute inset-0 ft-arch-grid opacity-[0.08]" aria-hidden />
      <WorkContainer>
        <FadeUp className="max-w-[40rem]">
          <WorkEyebrow>Team environment</WorkEyebrow>
          <h2
            id="careers-environment-heading"
            className="mt-5 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]"
          >
            Where focus, craft, and collaboration converge.
          </h2>
          <WorkRule className="mt-8 max-w-[10rem]" />
        </FadeUp>

        <Stagger className="mt-16 flex flex-col gap-20 lg:mt-24 lg:gap-28" stagger={0.12}>
          {environmentPanels.map((panel, i) => (
            <StaggerItem key={panel.title}>
              <article
                className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="group/visual relative aspect-[16/10] overflow-hidden rounded-[3px] border border-white/[0.08] bg-[#040d1a] shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
                  <Image
                    src={panel.image}
                    alt={panel.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/visual:scale-[1.04] group-hover/visual:brightness-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06132b]/90 via-[#06132b]/20 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,212,255,0.12),transparent_55%)]" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.32em] text-[#00d4ff]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#f4f0e8]">
                    {panel.title}
                  </h3>
                  <WorkRule className="mt-6 max-w-[8rem]" />
                  <p className="mt-6 max-w-[46ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.8] text-[#b8c0cc]">
                    {panel.body}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </WorkContainer>
    </section>
  );
}
