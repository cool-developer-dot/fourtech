"use client";

import Image from "next/image";
import { logo } from "@/lib/brand";

type Variant = "horizontal" | "stacked" | "mark" | "onDark";

const config: Record<
  Variant,
  { src: string; width: number; height: number; className: string }
> = {
  horizontal: {
    src: logo.horizontal,
    width: 220,
    height: 44,
    className: "h-9 w-auto md:h-10",
  },
  stacked: {
    src: logo.stacked,
    width: 120,
    height: 80,
    className: "h-14 w-auto",
  },
  mark: {
    src: logo.mark,
    width: 48,
    height: 48,
    className: "h-9 w-9 md:h-10 md:w-10",
  },
  onDark: {
    src: logo.onDark,
    width: 220,
    height: 44,
    className: "h-9 w-auto md:h-10",
  },
};

type Props = {
  variant?: Variant;
  className?: string;
  priority?: boolean;
};

export function FourTechLogo({
  variant = "onDark",
  className = "",
  priority = false,
}: Props) {
  const { src, width, height, className: sizeClass } = config[variant];

  return (
    <Image
      src={src}
      alt="FourTech Solutions"
      width={width}
      height={height}
      priority={priority}
      className={`object-contain object-left ${sizeClass} ${className}`}
      style={{ width: "auto" }}
    />
  );
}
