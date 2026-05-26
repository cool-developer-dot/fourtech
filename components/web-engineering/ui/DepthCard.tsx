"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function DepthCard({ children, className = "", id }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function onMove(e: React.MouseEvent) {
    if (reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: py * -4, ry: px * 6 });
  }

  return (
    <motion.div
      id={id}
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
        transformPerspective: 1200,
      }}
      whileHover={
        reduce
          ? undefined
          : {
              boxShadow:
                "0 0 0 1px rgba(0,212,255,0.16), 0 36px 72px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.04)",
            }
      }
      transition={{ type: "spring", stiffness: 280, damping: 28 }}
      className={`group relative overflow-hidden rounded-[3px] border border-white/[0.07] bg-white/[0.025] backdrop-blur-md shadow-[0_20px_56px_rgba(0,0,0,0.38)] ${className}`}
    >
      <span
        className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-[#00d4ff]/0 transition-[border-color] duration-500 group-hover:border-[#00d4ff]/50"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r border-b border-[#00d4ff]/0 transition-[border-color] duration-500 group-hover:border-[#00d4ff]/50"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 shadow-[inset_0_0_80px_rgba(0,212,255,0.04)] transition-opacity duration-500 group-hover:opacity-100" />
      {children}
    </motion.div>
  );
}
