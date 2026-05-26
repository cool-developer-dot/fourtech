"use client";

import { useRef, useState, type ReactNode } from "react";

/** Ambient shell for practice pages — Oxford navy with mouse-reactive gold glow. */
export function PracticeShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 58, y: 32 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  }

  function onLeave() {
    setGlow({ x: 58, y: 32 });
  }

  return (
    <div
      ref={ref}
      className="relative bg-[#061120] text-[#f4f0e8] selection:bg-[#00d4ff]/20"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-90"
        style={{
          backgroundImage: `radial-gradient(ellipse 85% 50% at ${glow.x}% ${glow.y}%, rgba(0,212,255,0.045), transparent 55%)`,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_75%_5%,rgba(30,58,138,0.06)_0%,transparent_45%)]"
        aria-hidden
      />
      <div
        className="ft-noise pointer-events-none absolute inset-0 z-[1] opacity-[0.04] mix-blend-overlay"
        aria-hidden
      />
      <div className="relative z-[2]">{children}</div>
    </div>
  );
}
