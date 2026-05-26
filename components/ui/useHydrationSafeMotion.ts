"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** Avoid SSR/client mismatch from useReducedMotion + entrance animations. */
export function useHydrationSafeReducedMotion() {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return !mounted || prefersReduced;
}
