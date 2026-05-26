"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  href?: string;
  type?: "button" | "submit";
};

const spring = { stiffness: 220, damping: 22, mass: 0.35 };

export function MagneticButton({
  children,
  className = "",
  href,
  type = "button",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const shine = useTransform([x, y], ([mx, my]) => {
    const px = 50 + Number(mx) * 0.15;
    const py = 50 + Number(my) * 0.15;
    return `radial-gradient(120px circle at ${px}% ${py}%, rgba(255,255,255,0.07), transparent 55%)`;
  });

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * 0.12);
    y.set(dy * 0.12);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  const inner = (
    <motion.span
      style={{ backgroundImage: shine }}
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
    />
  );

  const classes = `group relative inline-flex min-h-[44px] items-center justify-center overflow-hidden rounded-[2px] border border-[#00d4ff]/35 bg-white/[0.03] px-7 py-2.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7ee8ff] backdrop-blur-sm transition-[border-color,box-shadow] duration-500 hover:border-[#00d4ff]/55 hover:shadow-[0_0_0_1px_rgba(0,212,255,0.12),0_24px_48px_rgba(0,0,0,0.35)] ${className}`;

  if (href) {
    return (
      <div ref={ref} className="inline-block" onMouseMove={onMove} onMouseLeave={onLeave}>
        <motion.a href={href} className={classes} style={{ x, y }} whileTap={{ scale: 0.99 }}>
          {inner}
          <span className="relative z-10">{children}</span>
        </motion.a>
      </div>
    );
  }

  return (
    <div ref={ref} className="inline-block" onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.button type={type} className={classes} style={{ x, y }} whileTap={{ scale: 0.99 }}>
        {inner}
        <span className="relative z-10">{children}</span>
      </motion.button>
    </div>
  );
}
