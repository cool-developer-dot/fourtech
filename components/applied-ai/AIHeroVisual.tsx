"use client";

import { motion, useReducedMotion } from "framer-motion";

const layers = [
  { label: "Ingestion", y: "10%", x: "10%", delay: 0 },
  { label: "Embeddings", y: "26%", x: "54%", delay: 0.12 },
  { label: "Retrieval", y: "44%", x: "16%", delay: 0.24 },
  { label: "Orchestration", y: "58%", x: "56%", delay: 0.36 },
  { label: "Evaluation", y: "74%", x: "30%", delay: 0.48 },
] as const;

const nodes = [
  { cx: "18%", cy: "22%" },
  { cx: "72%", cy: "30%" },
  { cx: "28%", cy: "68%" },
  { cx: "68%", cy: "72%" },
  { cx: "48%", cy: "48%" },
] as const;

export function AIHeroVisual({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`relative isolate h-full min-h-[280px] w-full ${className}`}
      initial={reduce ? false : { opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="pointer-events-none absolute inset-[-8%] rounded-[2px] bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,212,255,0.1),transparent_58%)]"
        animate={reduce ? undefined : { opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <div className="absolute inset-0 overflow-hidden rounded-[3px] border border-white/[0.06] bg-[#040d18]/80 shadow-[0_40px_100px_rgba(0,0,0,0.55)] backdrop-blur-sm">
        <motion.div
          className="absolute inset-0 ft-arch-grid opacity-45"
          animate={reduce ? undefined : { opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />

        <svg
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="ai-flow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,212,255,0)" />
              <stop offset="50%" stopColor="rgba(0,212,255,0.35)" />
              <stop offset="100%" stopColor="rgba(0,212,255,0)" />
            </linearGradient>
          </defs>
          <line x1="18%" y1="22%" x2="48%" y2="48%" stroke="url(#ai-flow)" strokeWidth="0.5" />
          <line x1="72%" y1="30%" x2="48%" y2="48%" stroke="url(#ai-flow)" strokeWidth="0.5" />
          <line x1="48%" y1="48%" x2="28%" y2="68%" stroke="url(#ai-flow)" strokeWidth="0.5" />
          <line x1="48%" y1="48%" x2="68%" y2="72%" stroke="url(#ai-flow)" strokeWidth="0.5" />
          <line x1="28%" y1="68%" x2="68%" y2="72%" stroke="url(#ai-flow)" strokeWidth="0.5" />
          {nodes.map((n, i) => (
            <circle
              key={i}
              cx={n.cx}
              cy={n.cy}
              r="3"
              fill="rgba(0,212,255,0.45)"
            />
          ))}
        </svg>

        {/* Stacked architecture layers */}
        <motion.div
          className="absolute left-[6%] top-[12%] w-[min(44%,220px)] space-y-2"
          initial={reduce ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {["Context window", "Vector index", "Guardrails"].map((row, i) => (
            <motion.div
              key={row}
              className="rounded-[2px] border border-white/[0.07] bg-[#061120]/90 px-3 py-2 backdrop-blur-md"
              animate={reduce ? undefined : { x: [0, i % 2 === 0 ? 2 : -2, 0] }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.4,
              }}
            >
              <p className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.18em] text-[#b8c0cc]/80">
                {row}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {layers.map((layer) => (
          <motion.div
            key={layer.label}
            className="absolute rounded-[2px] border border-[#00d4ff]/18 bg-[#061120]/92 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-md"
            style={{ top: layer.y, left: layer.x }}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 + layer.delay, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[8px] uppercase tracking-[0.2em] text-[#00d4ff]/85">
              {layer.label}
            </p>
          </motion.div>
        ))}

        {/* Knowledge panel */}
        <motion.div
          className="absolute right-[5%] top-[14%] w-[min(240px,42%)] rounded-[2px] border border-white/[0.08] bg-[#020a14]/95 p-4 shadow-[0_16px_48px_rgba(0,0,0,0.5)]"
          initial={reduce ? false : { opacity: 0, x: 14 }}
          animate={
            reduce
              ? { opacity: 1, x: 0 }
              : { opacity: 1, x: 0, y: [0, -4, 0] }
          }
          transition={
            reduce
              ? { duration: 0.85, delay: 0.55 }
              : {
                  opacity: { duration: 0.85, delay: 0.55 },
                  x: { duration: 0.85, delay: 0.55 },
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                }
          }
        >
          <div className="mb-3 flex gap-1.5" aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-[#00d4ff]/45" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/12" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/12" />
          </div>
          <p className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[9px] uppercase tracking-[0.2em] text-[#00d4ff]/80">
            Pipeline status
          </p>
          <div className="mt-3 space-y-2">
            {[
              { k: "Latency p95", v: "1.8s" },
              { k: "Retrieval", v: "0.94" },
              { k: "Eval pass", v: "97%" },
            ].map((stat) => (
              <div
                key={stat.k}
                className="flex items-center justify-between border-b border-white/[0.04] pb-2 last:border-0 last:pb-0"
              >
                <span className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] text-[#b8c0cc]">
                  {stat.k}
                </span>
                <span className="font-[family-name:var(--font-geist-mono),ui-monospace,monospace] text-[9px] text-[#7ee8ff]">
                  {stat.v}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-[10%] left-[18%] right-[18%] h-px bg-gradient-to-r from-transparent via-[#00d4ff]/35 to-transparent"
          animate={reduce ? undefined : { opacity: [0.25, 0.7, 0.25] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />

        {!reduce
          ? Array.from({ length: 16 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-px w-px rounded-full bg-[#00d4ff]/50"
                style={{
                  left: `${8 + ((i * 17) % 84)}%`,
                  top: `${6 + ((i * 23) % 88)}%`,
                }}
                animate={{
                  opacity: [0.1, 0.55, 0.1],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 3.5 + (i % 4),
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: "easeInOut",
                }}
                aria-hidden
              />
            ))
          : null}
      </div>

      <motion.div
        className="pointer-events-none absolute -inset-4 rounded-[6px] bg-[radial-gradient(ellipse_at_center,rgba(30,58,138,0.07),transparent_70%)]"
        animate={reduce ? undefined : { opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
    </motion.div>
  );
}
