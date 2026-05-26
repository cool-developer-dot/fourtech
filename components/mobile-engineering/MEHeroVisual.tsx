"use client";

import { motion, useReducedMotion } from "framer-motion";

const uiPanels = [
  { label: "Session", value: "Active", y: "14%", x: "58%", delay: 0.1 },
  { label: "Sync", value: "Queued · 3", y: "32%", x: "12%", delay: 0.25 },
  { label: "Biometric", value: "Verified", y: "52%", x: "62%", delay: 0.4 },
] as const;

const screenLines = [
  { w: "72%", opacity: 0.9 },
  { w: "58%", opacity: 0.6 },
  { w: "64%", opacity: 0.75 },
  { w: "44%", opacity: 0.45 },
];

export function MEHeroVisual({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`relative isolate h-full min-h-[280px] w-full ${className}`}
      initial={reduce ? false : { opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="pointer-events-none absolute inset-[-8%] rounded-[2px] bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,212,255,0.12),transparent_58%)]"
        animate={reduce ? undefined : { opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <div className="absolute inset-0 overflow-hidden rounded-[3px] border border-white/[0.06] bg-[#040d18]/80 shadow-[0_40px_100px_rgba(0,0,0,0.55)] backdrop-blur-sm">
        <motion.div
          className="absolute inset-0 ft-arch-grid opacity-50"
          animate={reduce ? undefined : { opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />

        {/* Primary device frame */}
        <motion.div
          className="absolute left-[8%] top-[10%] h-[min(72%,420px)] w-[min(38%,200px)] rounded-[18px] border border-white/[0.12] bg-[#020a14]/95 p-[6px] shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={
            reduce
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -6, 0] }
          }
          transition={
            reduce
              ? { duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }
              : { y: { duration: 5, repeat: Infinity, ease: "easeInOut" }, opacity: { duration: 0.85, delay: 0.35 } }
          }
        >
          <motion.div
            className="absolute inset-0 rounded-[14px] bg-gradient-to-br from-white/[0.06] via-transparent to-transparent opacity-60"
            animate={reduce ? undefined : { opacity: [0.3, 0.65, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          />
          <motion.div
            className="absolute left-1/2 top-[5px] h-[3px] w-[28%] -translate-x-1/2 rounded-full bg-[#061120]"
            aria-hidden
          />
          <motion.div
            className="flex h-full flex-col rounded-[12px] border border-white/[0.05] bg-[#061120] p-4 pt-6"
            animate={reduce ? undefined : { y: [0, -2, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          >
            <div className="mb-4 h-px w-8 bg-gradient-to-r from-[#00d4ff]/80 to-transparent" />
            {screenLines.map((line, i) => (
              <span
                key={i}
                className="mb-2.5 block h-1.5 rounded-full bg-[#00d4ff]/25"
                style={{ width: line.w, opacity: line.opacity }}
                aria-hidden
              />
            ))}
            <div className="mt-auto grid grid-cols-2 gap-2">
              <span className="h-8 rounded-[4px] border border-[#00d4ff]/20 bg-[#00d4ff]/[0.06]" />
              <span className="h-8 rounded-[4px] border border-white/[0.06] bg-white/[0.03]" />
            </div>
          </motion.div>
        </motion.div>

        {/* Secondary device — offset */}
        <motion.div
          className="absolute right-[6%] top-[22%] h-[min(58%,340px)] w-[min(32%,168px)] rounded-[16px] border border-white/[0.08] bg-[#020a14]/90 p-[5px] shadow-[0_20px_56px_rgba(0,0,0,0.48)]"
          initial={reduce ? false : { opacity: 0, x: 16 }}
          animate={
            reduce
              ? { opacity: 1, x: 0 }
              : { opacity: 1, x: 0, y: [0, 8, 0] }
          }
          transition={
            reduce
              ? { duration: 0.85, delay: 0.5 }
              : {
                  opacity: { duration: 0.85, delay: 0.5 },
                  x: { duration: 0.85, delay: 0.5 },
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
                }
          }
        >
          <div className="flex h-full flex-col rounded-[11px] border border-white/[0.04] bg-gradient-to-b from-[#0c1a2e] to-[#061120] p-3 pt-5">
            <p className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.22em] text-[#00d4ff]/80">
              Release
            </p>
            <p className="mt-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[11px] text-[#f4f0e8]/90">
              v4.2.0
            </p>
            <div className="mt-4 space-y-2">
              {["Build", "TestFlight", "Store"].map((step, i) => (
                <motion.div
                  key={step}
                  className="flex items-center gap-2 rounded-[2px] border border-white/[0.05] bg-white/[0.02] px-2 py-1.5"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 + i * 0.12 }}
                >
                  <span className="h-1 w-1 rounded-full bg-[#00d4ff]/70" />
                  <span className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.14em] text-[#b8c0cc]">
                    {step}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {uiPanels.map((panel) => (
          <motion.div
            key={panel.label}
            className="absolute rounded-[2px] border border-[#00d4ff]/20 bg-[#061120]/92 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-md"
            style={{ top: panel.y, left: panel.x }}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 + panel.delay, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.2em] text-[#00d4ff]/75">
              {panel.label}
            </p>
            <p className="mt-0.5 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] text-[#f4f0e8]/85">
              {panel.value}
            </p>
          </motion.div>
        ))}

        <motion.div
          className="absolute bottom-[12%] left-[22%] right-[22%] h-px bg-gradient-to-r from-transparent via-[#00d4ff]/40 to-transparent"
          animate={reduce ? undefined : { opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />

        {!reduce
          ? Array.from({ length: 14 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-px w-px rounded-full bg-[#00d4ff]/55"
                style={{
                  left: `${10 + ((i * 19) % 80)}%`,
                  top: `${6 + ((i * 27) % 88)}%`,
                }}
                animate={{
                  opacity: [0.12, 0.65, 0.12],
                  scale: [1, 1.6, 1],
                }}
                transition={{
                  duration: 3.2 + (i % 3),
                  repeat: Infinity,
                  delay: i * 0.18,
                  ease: "easeInOut",
                }}
                aria-hidden
              />
            ))
          : null}
      </div>

      <motion.div
        className="pointer-events-none absolute -inset-4 rounded-[6px] bg-[radial-gradient(ellipse_at_center,rgba(30,58,138,0.08),transparent_70%)]"
        animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
    </motion.div>
  );
}
