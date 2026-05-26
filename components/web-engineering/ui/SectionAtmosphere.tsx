"use client";

import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
  grid?: boolean;
  gridOpacity?: number;
};

export function SectionAtmosphere({
  children,
  className = "",
  id,
  grid = true,
  gridOpacity = 0.35,
}: Props) {
  return (
    <section id={id} className={`relative overflow-hidden ${className}`}>
      {grid ? (
        <div
          className="pointer-events-none absolute inset-0 ft-arch-grid"
          style={{ opacity: gridOpacity }}
          aria-hidden
        />
      ) : null}
      <div className="relative z-10">{children}</div>
    </section>
  );
}

export function SectionContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 ${className}`}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.42em] text-[#00d4ff]">
      {children}
    </p>
  );
}

export function GoldRuleH({ className = "" }: { className?: string }) {
  return (
    <span
      className={`block h-px bg-gradient-to-r from-[#00d4ff]/85 via-[#00d4ff]/40 to-transparent ${className}`}
      aria-hidden
    />
  );
}

export function GoldRuleV({ className = "" }: { className?: string }) {
  return (
    <span
      className={`w-px bg-gradient-to-b from-[#00d4ff]/70 via-[#00d4ff]/25 to-transparent ${className}`}
      aria-hidden
    />
  );
}
