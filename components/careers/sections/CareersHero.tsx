"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { HeroNav } from "@/components/hero/HeroNav";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { useHydrationSafeReducedMotion } from "@/components/ui/useHydrationSafeMotion";
import { WorkContainer, WorkEyebrow, WorkRule } from "@/components/work/ui/WorkContainer";

const ease = [0.22, 1, 0.36, 1] as const;

export function CareersHero() {
  const reduce = useHydrationSafeReducedMotion();
  const [parallaxReady, setParallaxReady] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  useEffect(() => {
    setParallaxReady(true);
  }, []);

  return (
    <>
      <HeroNav />
      <section
        ref={ref}
        className="relative min-h-[100dvh] overflow-hidden bg-[#06132b]"
        aria-labelledby="careers-hero-heading"
      >
        <div className="pointer-events-none absolute inset-0 ft-arch-grid opacity-[0.14]" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(0,212,255,0.08),transparent_55%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_80%,rgba(30,64,175,0.1),transparent_50%)]"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#06132b] to-transparent" />

        <motion.div
          style={parallaxReady && !reduce ? { y, opacity } : undefined}
          className="relative z-10"
        >
          <WorkContainer className="flex min-h-[100dvh] flex-col justify-end pb-20 pt-[120px] md:pb-28 md:pt-[140px]">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-8">
                <Stagger stagger={0.1}>
                  <StaggerItem>
                    <WorkEyebrow>Careers</WorkEyebrow>
                  </StaggerItem>
                  <StaggerItem>
                    <h1
                      id="careers-hero-heading"
                      className="mt-6 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(3rem,8.5vw,7rem)] font-normal leading-[0.96] tracking-[-0.03em] text-[#f4f0e8]"
                    >
                      Exceptional people.
                      <br />
                      <span className="text-[#94a3b8]">Consequential work.</span>
                    </h1>
                  </StaggerItem>
                </Stagger>
              </div>

              <FadeUp className="lg:col-span-4 lg:pb-2" delay={0.12}>
                <WorkRule className="mb-8 max-w-[8rem]" />
                <p className="max-w-[36ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[15px] leading-[1.8] tracking-[0.01em] text-[#b8c0cc]">
                  We hire slowly and stand behind the work — building technology that institutions
                  trust, with practitioners who prefer depth to visibility.
                </p>
                <motion.a
                  href="#roles"
                  className="group mt-10 inline-flex items-center gap-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#00d4ff]"
                  whileHover={reduce ? undefined : { x: 4 }}
                  transition={{ duration: 0.28, ease }}
                >
                  <span className="h-px w-10 bg-gradient-to-r from-[#00d4ff] to-transparent transition-all duration-500 group-hover:w-14" />
                  View open roles
                </motion.a>
              </FadeUp>
            </div>

            <FadeUp className="mt-20 md:mt-28" delay={0.22}>
              <div className="flex flex-wrap gap-x-10 gap-y-4 border-t border-white/[0.06] pt-8">
                {["Senior practitioners", "Remote-first", "United States", "Selective hiring"].map(
                  (item) => (
                    <span
                      key={item}
                      className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.28em] text-[#64748b]"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </FadeUp>
          </WorkContainer>
        </motion.div>
      </section>
    </>
  );
}
