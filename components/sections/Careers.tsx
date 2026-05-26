"use client";

import { MagneticButton } from "@/components/ui/MagneticButton";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";

const steps = [
  {
    title: "Introduction",
    body: "A disciplined conversation to confirm fit, risk posture, and the shape of the mandate.",
  },
  {
    title: "Architectural review",
    body: "Senior engineers and design leads interrogate constraints — technical, organisational, and political.",
  },
  {
    title: "Embedded partnership",
    body: "Small, accountable teams with clear authority lines. No benchwarmers. No theatre.",
  },
  {
    title: "Steady-state handoff",
    body: "Documentation, runbooks, and ownership transfer designed for operators — not slide decks.",
  },
] as const;

export function Careers() {
  return (
    <section
      id="careers"
      className="relative scroll-mt-[88px] px-4 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-36 xl:px-12 2xl:px-16"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/25 to-transparent" />
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-24">
          <FadeUp>
            <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.42em] text-[#00d4ff]">
              Careers
            </p>
            <h2 className="mt-4 max-w-[14ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#f4f0e8]">
              We hire slowly and stand behind the work.
            </h2>
            <p className="mt-8 max-w-[46ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.8] text-[#b8c0cc]">
              FourTech is built for senior practitioners who prefer depth to visibility. If your best work happens in
              rooms with real stakes, you will likely feel at home here.
            </p>
            <div className="mt-10">
              <MagneticButton href="#contact">Request a private conversation</MagneticButton>
            </div>
          </FadeUp>

          <div className="relative border-l border-white/[0.08] pl-10 sm:pl-12">
            <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-[#00d4ff]/55 via-[#00d4ff]/20 to-transparent" />
            <Stagger className="flex flex-col gap-12" stagger={0.12}>
              {steps.map((s, i) => (
                <StaggerItem key={s.title}>
                  <div className="relative pl-2">
                    <span className="absolute -left-[41px] top-1.5 h-2 w-2 rounded-full border border-[#00d4ff]/55 bg-[#06132b] shadow-[0_0_0_5px_rgba(2,6,23,0.95)] sm:-left-[45px]" />
                    <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.32em] text-[#b8c0cc]">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-xl font-normal tracking-[-0.01em] text-[#f4f0e8]">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-[48ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.75] text-[#b8c0cc]">
                      {s.body}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
