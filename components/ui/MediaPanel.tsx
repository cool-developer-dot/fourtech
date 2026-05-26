"use client";

import { motion, type MotionValue } from "framer-motion";
import Image from "next/image";

type Props = {
  image: string;
  imageAlt: string;
  eyebrow: string;
  parallaxY?: MotionValue<string>;
  className?: string;
  orderClass?: string;
};

export function MediaPanel({
  image,
  imageAlt,
  eyebrow,
  parallaxY,
  className = "",
  orderClass = "",
}: Props) {
  return (
    <motion.div
      style={parallaxY ? { y: parallaxY } : undefined}
      className={`group/media relative aspect-[4/3] w-full overflow-hidden rounded-[3px] border border-white/[0.08] bg-[#06132b] shadow-[0_32px_80px_rgba(0,0,0,0.5)] ${orderClass} ${className}`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover object-center transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:scale-[1.04] group-hover/media:brightness-[1.06] group-hover/media:saturate-[1.08]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06132b]/95 via-[#06132b]/30 to-[#06132b]/10" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,212,255,0.18),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover/media:opacity-100" />
      <div className="absolute bottom-8 left-8 right-8 z-10 border-t border-[#00d4ff]/25 pt-4">
        <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.28em] text-[#e8edf5]/90">
          {eyebrow}
        </p>
      </div>
    </motion.div>
  );
}
