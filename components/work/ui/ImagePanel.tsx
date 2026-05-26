"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, type ReactNode } from "react";

type Props = {
  src: string;
  alt: string;
  eyebrow?: string;
  className?: string;
  priority?: boolean;
  children?: ReactNode;
};

export function ImagePanel({
  src,
  alt,
  eyebrow,
  className = "",
  priority = false,
  children,
}: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.1"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [1.06, 1, 1.02]);

  return (
    <div
      ref={ref}
      className={`group/panel relative overflow-hidden rounded-[3px] border border-white/[0.08] bg-[#040d1a] shadow-[0_40px_100px_rgba(0,0,0,0.55)] ${className}`}
    >
      <motion.div className="relative h-full w-full" style={{ y, scale }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover object-center transition-[filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/panel:brightness-[1.06] group-hover/panel:saturate-[1.05]"
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06132b]/95 via-[#06132b]/20 to-[#06132b]/5" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_15%,rgba(0,212,255,0.14),transparent_55%)] opacity-80 transition-opacity duration-700 group-hover/panel:opacity-100" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_40%,rgba(255,255,255,0.04)_50%,transparent_60%)] mix-blend-soft-light" />
      {eyebrow ? (
        <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-[#00d4ff]/20 px-8 py-6 backdrop-blur-[2px]">
          <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.32em] text-[#e8edf5]/85">
            {eyebrow}
          </p>
        </div>
      ) : null}
      {children}
    </div>
  );
}
