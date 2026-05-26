"use client";

import { useRef, useState, type ReactNode } from "react";

/** Same canvas as hero: slate-950 + warm gold ambient — no secondary page background. */
export function ContinuumShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 62, y: 28 });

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
    setGlow({ x: 62, y: 28 });
  }

  return (
    <div
      ref={ref}
      className="relative bg-[#06132b] text-[#f4f0e8] selection:bg-[#00d4ff]/20"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-95"
        style={{
          backgroundImage: `radial-gradient(ellipse 90% 55% at ${glow.x}% ${glow.y}%, rgba(0,212,255,0.055), transparent 52%)`,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_70%_0%,rgba(30,58,138,0.07)_0%,transparent_42%)]"
        aria-hidden
      />
      <div
        className="ft-noise pointer-events-none absolute inset-0 z-[1] opacity-[0.045] mix-blend-overlay"
        aria-hidden
      />
      <div className="relative z-[2]">{children}</div>
    </div>
  );
}
