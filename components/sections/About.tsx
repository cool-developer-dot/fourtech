"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { FadeUp } from "@/components/ui/FadeUp";

const quote =
  "We do not optimise for theatre. We optimise for the moment an executive is asked a hard question — and has the truth at hand.";

export function About() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="relative scroll-mt-[88px] overflow-hidden px-4 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-36 xl:px-12 2xl:px-16"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/25 to-transparent" />
      <div
        className={`pointer-events-none absolute inset-0 opacity-[0.35] ${reduce ? "" : "ft-arch-grid"}`}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(0,212,255,0.05),transparent_50%)]" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20 xl:gap-28">
        <div>
          <FadeUp>
            <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.42em] text-[#00d4ff]">
              About
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,3.8vw,3rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]">
              Built for boards, budgets, and consequences.
            </h2>
            <p className="mt-8 max-w-[52ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.8] tracking-[0.015em] text-[#b8c0cc]">
              FourTech Solutions operates as a senior partner to US enterprises and institutions. Our work spans
              strategy through execution — with engineering judgment, design taste, and the quiet confidence that
              comes from shipping under scrutiny.
            </p>
          </FadeUp>

          <motion.figure
            className="relative mt-14 border-l border-[#00d4ff]/35 pl-8"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12%" }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <blockquote className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(1.25rem,2.1vw,1.65rem)] font-normal leading-[1.45] tracking-[-0.01em] text-[#e8e4dc]">
              {quote}
            </blockquote>
            <figcaption className="mt-6 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.26em] text-[#b8c0cc]">
              Founding principle
            </figcaption>
          </motion.figure>
        </div>

        <motion.div
          className="relative flex min-h-[320px] items-stretch lg:min-h-[420px]"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="group/about-visual relative flex-1 overflow-hidden rounded-[3px] border border-white/[0.08] bg-[#06132b] shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
            <Image
              src="/about/about-us-firm.png"
              alt="United States enterprise skyline at twilight representing FourTech presence"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/about-visual:scale-[1.04] group-hover/about-visual:brightness-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06132b]/92 via-[#06132b]/35 to-[#06132b]/15" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,212,255,0.1)_0%,transparent_42%,rgba(30,58,138,0.12)_100%)]" />
            <div className="absolute left-8 top-8 z-10 h-16 w-px bg-gradient-to-b from-[#00d4ff]/80 to-transparent" />
            <div className="absolute left-8 top-8 z-10 w-16 h-px bg-gradient-to-r from-[#00d4ff]/80 to-transparent" />
            <div className="absolute bottom-10 right-10 z-10 max-w-[24ch] text-right">
              <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.32em] text-[#b8c0cc]">
                Washington · New York · Remote
              </p>
              <p className="mt-3 font-[family-name:var(--font-inter),system-ui,sans-serif] text-xl text-[#f4f0e8]/90">
                United States technology firm
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
