"use client";

import { motion } from "framer-motion";

export function HeroScrollHint() {
  return (
    <motion.div
      className="pointer-events-none flex items-center gap-3 text-[9px] font-medium tracking-[0.32em] text-[#00d4ff]/95"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.6 }}
    >
      <span className="relative flex h-8 w-3 flex-col items-center justify-start pt-0.5">
        <span className="h-5 w-px bg-[#00d4ff]/55" />
        <motion.span
          className="absolute top-5 text-[10px] leading-none"
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        >
          ↓
        </motion.span>
      </span>
      <span>SCROLL TO DISCOVER</span>
    </motion.div>
  );
}

export function HeroSectionDots() {
  return (
    <div
      className="pointer-events-none flex flex-col gap-2 py-1"
      aria-hidden
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#00d4ff]" />
      <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
      <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
    </div>
  );
}
