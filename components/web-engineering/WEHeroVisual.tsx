"use client";

import { motion, useReducedMotion } from "framer-motion";

const layers = [
  { label: "API Gateway", y: "12%", x: "8%", delay: 0 },
  { label: "Edge Cache", y: "28%", x: "52%", delay: 0.15 },
  { label: "Data Plane", y: "48%", x: "18%", delay: 0.3 },
  { label: "Auth Service", y: "62%", x: "58%", delay: 0.45 },
  { label: "Observability", y: "78%", x: "32%", delay: 0.6 },
] as const;

const codeLines = [
  "export const platform = createPlatform({",
  "  resilience: 'strict',",
  "  contracts: 'versioned',",
  "  observability: true,",
  "});",
];

export function WEHeroVisual({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`relative isolate h-full min-h-[280px] w-full ${className}`}
      initial={reduce ? false : { opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="pointer-events-none absolute inset-[-8%] rounded-[2px] bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,212,255,0.12),transparent_58%)]"
        aria-hidden
      />

      <div className="absolute inset-0 overflow-hidden rounded-[3px] border border-white/[0.06] bg-[#040d18]/80 shadow-[0_40px_100px_rgba(0,0,0,0.55)] backdrop-blur-sm">
        <motion.div
          className="absolute inset-0 ft-arch-grid opacity-50"
          animate={reduce ? undefined : { opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />

        <svg
          className="absolute inset-0 h-full w-full text-[#00d4ff]/20"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="we-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,212,255,0)" />
              <stop offset="50%" stopColor="rgba(0,212,255,0.35)" />
              <stop offset="100%" stopColor="rgba(0,212,255,0)" />
            </linearGradient>
          </defs>
          <line x1="15%" y1="20%" x2="75%" y2="35%" stroke="url(#we-line)" strokeWidth="0.5" />
          <line x1="75%" y1="35%" x2="55%" y2="70%" stroke="url(#we-line)" strokeWidth="0.5" />
          <line x1="15%" y1="20%" x2="30%" y2="75%" stroke="url(#we-line)" strokeWidth="0.5" />
          <line x1="30%" y1="75%" x2="55%" y2="70%" stroke="url(#we-line)" strokeWidth="0.5" />
          <circle cx="15%" cy="20%" r="3" fill="rgba(0,212,255,0.5)" />
          <circle cx="75%" cy="35%" r="3" fill="rgba(0,212,255,0.4)" />
          <circle cx="55%" cy="70%" r="3" fill="rgba(0,212,255,0.45)" />
          <circle cx="30%" cy="75%" r="2.5" fill="rgba(0,212,255,0.35)" />
        </svg>

        {layers.map((layer) => (
          <motion.div
            key={layer.label}
            className="absolute rounded-[2px] border border-[#00d4ff]/20 bg-[#061120]/90 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-md"
            style={{ top: layer.y, left: layer.x }}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 + layer.delay, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[9px] uppercase tracking-[0.2em] text-[#00d4ff]/90">
              {layer.label}
            </p>
          </motion.div>
        ))}

        <motion.div
          className="absolute right-[6%] top-[14%] w-[min(240px,42%)] rounded-[2px] border border-white/[0.08] bg-[#020a14]/95 p-4 shadow-[0_16px_48px_rgba(0,0,0,0.5)]"
          initial={reduce ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-3 flex gap-1.5" aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-[#00d4ff]/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          </div>
          <pre className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[10px] leading-[1.65] text-[#b8c0cc]/90">
            {codeLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </pre>
        </motion.div>

        {!reduce
          ? Array.from({ length: 18 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-px w-px rounded-full bg-[#00d4ff]/60"
                style={{
                  left: `${12 + ((i * 17) % 76)}%`,
                  top: `${8 + ((i * 23) % 84)}%`,
                }}
                animate={{
                  opacity: [0.15, 0.7, 0.15],
                  scale: [1, 1.8, 1],
                }}
                transition={{
                  duration: 3 + (i % 4),
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
                aria-hidden
              />
            ))
          : null}
      </div>

      <div
        className="pointer-events-none absolute -inset-4 rounded-[6px] bg-[radial-gradient(ellipse_at_center,rgba(30,58,138,0.08),transparent_70%)]"
        aria-hidden
      />
    </motion.div>
  );
}
