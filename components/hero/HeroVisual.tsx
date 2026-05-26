"use client";

import { HeroVisualCycle } from "./HeroVisualCycle";

type Props = {
  className?: string;
};

export function HeroVisual({ className }: Props) {
  return <HeroVisualCycle className={className} />;
}
