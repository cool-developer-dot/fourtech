"use client";

import { motion, useReducedMotion } from "framer-motion";

const uiFragments = [
  { label: "Type scale", y: "12%", x: "8%", delay: 0.1 },
  { label: "Spacing", y: "28%", x: "58%", delay: 0.22 },
  { label: "Components", y: "48%", x: "14%", delay: 0.34 },
] as const;

const wireRows = [
  { w: "88%", h: "h-2" },
  { w: "72%", h: "h-1.5" },
  { w: "64%", h: "h-8" },
  { w: "52%", h: "h-1.5" },
];

export function PDHeroVisual({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`relative isolate h-full min-h-[280px] w-full ${className}`}
      initial={reduce ? false : { opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="pointer-events-none absolute inset-[-8%] rounded-[2px] bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,212,255,0.11),transparent_58%)]"
        animate={reduce ? undefined : { opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <div className="absolute inset-0 overflow-hidden rounded-[3px] border border-white/[0.06] bg-[#040d18]/80 shadow-[0_40px_100px_rgba(0,0,0,0.55)] backdrop-blur-sm">
        <motion.div
          className="absolute inset-0 ft-arch-grid opacity-45"
          animate={reduce ? undefined : { opacity: [0.32, 0.52, 0.32] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />

        <motion.div
          className="absolute left-[7%] top-[10%] h-[min(70%,400px)] w-[min(46%,260px)] rounded-[3px] border border-white/[0.1] bg-[#020a14]/95 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.5)]"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={
            reduce
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -5, 0] }
          }
          transition={
            reduce
              ? { duration: 0.85, delay: 0.35 }
              : {
                  opacity: { duration: 0.85, delay: 0.35 },
                  y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
                }
          }
        >
          <motion.div
            className="absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/[0.05] via-transparent to-transparent"
            animate={reduce ? undefined : { opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          />
          <div className="relative mb-4 flex items-center justify-between">
            <span className="h-px w-8 bg-gradient-to-r from-[#00d4ff]/85 to-transparent" />
            <span className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.2em] text-[#00d4ff]/75">
              v3.2
            </span>
          </div>
          <div className="relative space-y-3 border border-dashed border-white/[0.08] p-4">
            {wireRows.map((row, i) => (
              <span
                key={i}
                className={`block rounded-[2px] bg-[#00d4ff]/15 ${row.h}`}
                style={{ width: row.w }}
                aria-hidden
              />
            ))}
          </div>
          <div className="relative mt-4 grid grid-cols-3 gap-2">
            {["8", "16", "24"].map((token) => (
              <div
                key={token}
                className="flex flex-col items-center rounded-[2px] border border-white/[0.06] bg-white/[0.02] py-2"
              >
                <span
                  className="mb-1.5 w-full bg-[#00d4ff]/20"
                  style={{ height: `${Number(token) / 2}px` }}
                  aria-hidden
                />
                <span className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[7px] text-[#b8c0cc]">
                  {token}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="absolute right-[5%] top-[18%] w-[min(38%,200px)] rounded-[2px] border border-white/[0.08] bg-[#061120]/92 p-4 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-md"
          initial={reduce ? false : { opacity: 0, x: 14 }}
          animate={
            reduce
              ? { opacity: 1, x: 0 }
              : { opacity: 1, x: 0, y: [0, 6, 0] }
          }
          transition={
            reduce
              ? { duration: 0.85, delay: 0.5 }
              : {
                  opacity: { duration: 0.85, delay: 0.5 },
                  x: { duration: 0.85, delay: 0.5 },
                  y: { duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
                }
          }
        >
          <p className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.22em] text-[#00d4ff]/80">
            Design system
          </p>
          <div className="mt-3 space-y-2">
            {["Primary button", "Input field", "Data table"].map((comp) => (
              <div
                key={comp}
                className="rounded-[2px] border border-white/[0.06] bg-white/[0.02] px-2.5 py-2"
              >
                <span className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] text-[#f4f0e8]/85">
                  {comp}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {uiFragments.map((frag) => (
          <motion.div
            key={frag.label}
            className="absolute rounded-[2px] border border-[#00d4ff]/18 bg-[#061120]/90 px-3 py-2 backdrop-blur-md"
            style={{ top: frag.y, left: frag.x }}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 + frag.delay, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.18em] text-[#00d4ff]/80">
              {frag.label}
            </p>
          </motion.div>
        ))}

        <motion.div
          className="absolute bottom-[11%] left-[20%] right-[20%] h-px bg-gradient-to-r from-transparent via-[#00d4ff]/35 to-transparent"
          animate={reduce ? undefined : { opacity: [0.2, 0.65, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />

        {!reduce
          ? Array.from({ length: 12 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-px w-px rounded-full bg-[#00d4ff]/45"
                style={{
                  left: `${10 + ((i * 19) % 82)}%`,
                  top: `${8 + ((i * 27) % 86)}%`,
                }}
                animate={{
                  opacity: [0.1, 0.5, 0.1],
                  scale: [1, 1.4, 1],
                }}
                transition={{
                  duration: 3.8 + (i % 3),
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
                aria-hidden
              />
            ))
          : null}
      </div>

      <motion.div
        className="pointer-events-none absolute -inset-4 rounded-[6px] bg-[radial-gradient(ellipse_at_center,rgba(30,58,138,0.07),transparent_70%)]"
        animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
    </motion.div>
  );
}
