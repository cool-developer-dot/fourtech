"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { techLogoUrl, type TechLogoEntry } from "@/lib/we-tech-logos";

function Monogram({ name }: { name: string }) {
  const letters = name
    .split(/[\s.&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <span className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-sm font-semibold tracking-tight text-[#00d4ff]">
      {letters || "·"}
    </span>
  );
}

export function TechLogoCard({ name, slug }: TechLogoEntry) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="group/tech flex flex-col items-center gap-3 rounded-[3px] border border-white/[0.08] bg-white/[0.03] px-3 py-4 backdrop-blur-sm transition-[border-color,box-shadow] duration-400 hover:border-[#00d4ff]/30 hover:shadow-[0_0_28px_rgba(0,212,255,0.1)] sm:px-4 sm:py-5"
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative flex h-12 w-12 items-center justify-center rounded-[3px] border border-white/[0.06] bg-[#06132b]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors duration-400 group-hover/tech:border-[#00d4ff]/25 group-hover/tech:bg-[#0a1830]">
        {slug ? (
          <Image
            src={techLogoUrl(slug)}
            alt={`${name} logo`}
            width={28}
            height={28}
            className="h-7 w-7 object-contain opacity-90 transition-[opacity,transform] duration-400 group-hover/tech:scale-105 group-hover/tech:opacity-100"
            unoptimized
          />
        ) : (
          <Monogram name={name} />
        )}
      </div>
      <span className="text-center font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium leading-tight tracking-[0.04em] text-[#e2e8f0]/90 transition-colors duration-300 group-hover/tech:text-[#f8fafc] sm:text-[11px]">
        {name}
      </span>
    </motion.div>
  );
}
