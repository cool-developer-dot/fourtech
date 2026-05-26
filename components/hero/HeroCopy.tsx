"use client";

import { motion } from "framer-motion";

export function HeroCopy() {
  return (
    <div className="relative z-20 flex max-w-full flex-col justify-center pb-6 pt-4 sm:pb-8 sm:pt-5 md:pb-9 md:pt-6 lg:pb-10 lg:pr-6 lg:pt-2 xl:pr-8 2xl:pr-10">
      <motion.div
        className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 md:mb-7"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="shrink-0 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.44em] text-[#00d4ff] md:text-[10.5px]">
          A UNITED STATES TECHNOLOGY FIRM
        </p>
        <span
          className="hidden h-px min-w-[3rem] flex-1 bg-gradient-to-r from-[#00d4ff]/85 to-transparent md:block md:max-w-[min(280px,26vw)]"
          aria-hidden
        />
      </motion.div>

      <div className="relative">
        <motion.h1
          className="max-w-[min(100%,600px)] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2.4rem,5.5vw,5.2rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#f4f0e8] antialiased md:max-w-[min(100%,620px)] lg:text-[clamp(2.6rem,5.2vw,5rem)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="block font-semibold">Software of</span>
          <span className="block font-semibold">consequence,</span>
          <span className="relative block font-semibold">
            engineered with{" "}
            <span className="text-[#00d4ff]">intent.</span>
            <span
              className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-[min(100%,380px)] max-w-full bg-gradient-to-r from-transparent via-white/22 to-transparent opacity-80 blur-[0.5px] md:-bottom-1 md:via-white/28"
              aria-hidden
            />
          </span>
        </motion.h1>
      </div>

      <motion.p
        className="mt-6 max-w-[min(100%,460px)] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13.5px] font-normal leading-[1.74] tracking-[0.015em] text-[#b8c0cc] md:mt-7 md:text-[14.5px] md:leading-[1.72] lg:max-w-[min(100%,440px)]"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      >
        FourTech Solutions partners with ambitious organisations to deliver web
        platforms, mobile applications, applied artificial intelligence, and
        product design — across four integrated practices, under one accountable
        team.
      </motion.p>

      <motion.div
        className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-3.5 md:mt-9"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.a
          href="#contact"
          className="group relative inline-flex min-h-[44px] items-center justify-center overflow-hidden rounded-[3px] bg-gradient-to-b from-[#00d4ff] via-[#00b8e0] to-[#0088b8] px-6.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9.5px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_0_1px_rgba(0,212,255,0.4),0_14px_48px_rgba(0,212,255,0.52),inset_0_1px_0_rgba(255,255,255,0.15)]"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="pointer-events-none absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/18 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[100%]" />
          <span className="pointer-events-none absolute inset-x-3 bottom-0 h-[45%] rounded-full bg-[#7ee8ff]/35 blur-2xl transition-opacity duration-300 group-hover:opacity-90" />
          <span className="relative z-10">BEGIN A CONVERSATION</span>
        </motion.a>

        <motion.a
          href="#work"
          className="group relative inline-flex min-h-[44px] items-center justify-center rounded-[3px] border border-[#00d4ff]/45 bg-transparent px-6.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#00d4ff] shadow-none transition-[border-color,color,box-shadow] duration-300 hover:border-[#7ee8ff]/85 hover:text-[#b8f4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.16)]"
          whileHover={{ y: -1 }}
          transition={{ duration: 0.22 }}
        >
          <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/0 via-[#00d4ff]/08 to-[#00d4ff]/0" />
          </span>
          <span className="relative z-10">VIEW OUR WORK →</span>
        </motion.a>
      </motion.div>
    </div>
  );
}
