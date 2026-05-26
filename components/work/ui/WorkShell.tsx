"use client";

import { useRef, useState, type ReactNode } from "react";

export function WorkShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 42, y: 28 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  }

  return (
    <div
      ref={ref}
      className="relative bg-[#06132b] text-[#f4f0e8] selection:bg-[#00d4ff]/20"
      onMouseMove={onMove}
      onMouseLeave={() => setGlow({ x: 42, y: 28 })}
    >
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          backgroundImage: `radial-gradient(ellipse 70% 45% at ${glow.x}% ${glow.y}%, rgba(0,212,255,0.05), transparent 58%)`,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_80%_0%,rgba(30,64,175,0.08),transparent_50%)]"
        aria-hidden
      />
      <div className="ft-noise pointer-events-none fixed inset-0 z-[1] opacity-[0.035]" aria-hidden />
      <div className="relative z-[2]">{children}</div>
    </div>
  );
}
