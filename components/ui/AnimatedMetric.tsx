"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Props = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  /** Upper bound for display (e.g. satisfaction capped at 5.0). Omit for no cap. */
  max?: number;
  className?: string;
};

export function AnimatedMetric({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  max,
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const target = Math.min(max ?? Number.POSITIVE_INFINITY, Math.max(0, value));
  const inView = useInView(ref, {
    once: true,
    amount: 0.35,
    margin: "0px 0px 12% 0px",
  });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const controls = animate(0, target, {
      duration: 2.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
      onComplete: () => setDisplay(target),
    });
    return () => {
      controls.stop();
    };
  }, [inView, target]);

  const text =
    decimals > 0
      ? `${prefix}${display.toFixed(decimals)}${suffix}`
      : `${prefix}${Math.round(display)}${suffix}`;

  return (
    <span ref={ref} className={`inline-block min-w-[2ch] ${className}`}>
      <span className="tabular-nums">{text}</span>
    </span>
  );
}
