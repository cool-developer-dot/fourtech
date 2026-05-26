"use client";

import { HeroNav } from "./HeroNav";
import { HeroCopy } from "./HeroCopy";
import { HeroVisual } from "./HeroVisual";
import { HeroScrollHint, HeroSectionDots } from "./HeroFooterHints";

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] w-full bg-[#06132b] text-[#f8fafc]">
      {/* Background atmosphere — left / copy side only so globe stays clean */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full max-w-[58%] bg-[radial-gradient(ellipse_at_30%_40%,rgba(0,212,255,0.1)_0%,transparent_62%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-0 w-[min(50%,26rem)] bg-gradient-to-r from-[#06132b]/90 via-[#06132b]/40 to-transparent"
        aria-hidden
      />
      <div
        className="ft-noise pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
        aria-hidden
      />

      <HeroNav />

      <div className="relative z-10 flex min-h-[100dvh] flex-col pt-[92px]">
        <div className="relative mx-auto grid min-h-0 w-full max-w-[1920px] flex-1 grid-cols-1 items-center gap-10 px-4 pb-6 pt-2 sm:px-6 sm:pb-8 sm:pt-4 md:px-8 md:pb-10 lg:grid-cols-[minmax(0,42%)_minmax(0,58%)] lg:gap-8 lg:px-10 lg:pb-4 lg:pt-2 xl:gap-10 xl:px-12 2xl:px-16">
          <div className="relative z-20 flex min-w-0 flex-col justify-center lg:pr-4">
            <HeroCopy />
          </div>

          <div className="relative z-10 flex w-full items-center justify-center overflow-visible py-4 lg:py-0">
            <div className="relative mx-auto aspect-square w-[min(100%,min(72vw,520px))] max-w-full">
              <HeroVisual className="size-full" />
            </div>
          </div>
        </div>

        <div className="relative z-30 mt-auto flex shrink-0 items-end justify-between px-4 pb-6 pt-2 sm:px-6 sm:pb-8 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <HeroScrollHint />
          <HeroSectionDots />
        </div>
      </div>
    </section>
  );
}
