"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/FadeUp";

const cards = [
  {
    id: "practice-web",
    href: "/practices/web-engineering",
    n: "01",
    title: "Web Engineering",
    body: "Platforms engineered for scale, security, and long operational life — not launch-day vanity.",
    pills: ["Systems design", "Edge performance", "Accessibility", "Observability"],
    image: "/practices/practice-web-engineering.png",
    imageAlt: "Abstract golden network architecture representing scalable web platforms",
  },
  {
    id: "practice-mobile",
    href: "/practices/mobile-engineering",
    n: "02",
    title: "Mobile Engineering",
    body: "Native and cross‑surface experiences with disciplined release architecture and measured motion.",
    pills: ["iOS & Android", "Offline-first", "Biometrics", "CI/CD"],
    image: "/practices/practice-mobile-engineering.png",
    imageAlt: "Fluid glass mobile surfaces with golden motion trails",
  },
  {
    id: "practice-ai",
    href: "/practices/applied-ai",
    n: "03",
    title: "Applied AI",
    body: "Models embedded where they earn trust: workflow, risk, and decision support — governed and explainable.",
    pills: ["Evaluation", "RAG & tooling", "Safety review", "MLOps"],
    image: "/practices/practice-applied-ai.png",
    imageAlt: "Luminous neural lattice representing governed applied AI",
  },
  {
    id: "practice-design",
    href: "/practices/product-design",
    n: "04",
    title: "Product Design",
    body: "Interfaces and design systems that carry institutional tone — restraint, hierarchy, and craft.",
    pills: ["Design systems", "Prototyping", "UX research", "Content design"],
    image: "/practices/practice-product-design.png",
    imageAlt: "Layered UI planes and design system geometry in gold light",
  },
] as const;

function BentoCard({
  id,
  n,
  title,
  body,
  pills,
  image,
  imageAlt,
  href,
}: {
  id: string;
  n: string;
  title: string;
  body: string;
  pills: readonly string[];
  image: string;
  imageAlt: string;
  href?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function onMove(e: React.MouseEvent) {
    if (reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: py * -5, ry: px * 7 });
  }

  const card = (
    <motion.article
      id={href ? undefined : id}
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
        transformPerspective: 1100,
      }}
      whileHover={
        reduce
          ? undefined
          : {
              boxShadow:
                "0 0 0 1px rgba(0,212,255,0.18), 0 40px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.04)",
            }
      }
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="group relative flex min-h-[320px] flex-col overflow-hidden rounded-[3px] border border-white/[0.07] bg-[#030a14] p-8 shadow-[0_24px_64px_rgba(0,0,0,0.35)] backdrop-blur-md sm:min-h-[340px] md:min-h-[300px] md:p-10"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div
          className={`absolute inset-0 origin-center md:inset-y-0 md:left-[38%] md:right-0 ${
            reduce ? "" : "transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          }`}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[65%_center] opacity-[0.92] saturate-[1.08] contrast-[1.05] transition-[filter,opacity] duration-700 group-hover:opacity-100 group-hover:saturate-[1.15] group-hover:brightness-[1.06] md:object-[72%_center]"
            priority={n === "01" || n === "02"}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#06132b]/30 via-[#06132b]/55 to-[#06132b] md:bg-gradient-to-r md:from-[#06132b] md:via-[#06132b]/88 md:to-[#06132b]/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_50%,rgba(2,6,23,0.97),transparent_52%)] md:bg-[radial-gradient(ellipse_at_22%_50%,rgba(2,6,23,0.98),transparent_58%)]" />
        <div className="absolute inset-0 opacity-60 mix-blend-soft-light bg-[radial-gradient(circle_at_85%_40%,rgba(0,212,255,0.22),transparent_45%)] transition-opacity duration-700 group-hover:opacity-90" />
      </div>

      <span
        className="pointer-events-none absolute -right-2 -top-6 z-[1] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(5.5rem,14vw,9rem)] font-normal leading-none tracking-tight text-[#00d4ff]/[0.07] transition-colors duration-700 group-hover:text-[#00d4ff]/[0.14]"
        aria-hidden
      >
        {n}
      </span>
      <div className="relative z-10 flex flex-1 flex-col md:max-w-[58%]">
        <div className="mb-5 h-px w-10 bg-gradient-to-r from-[#00d4ff]/90 to-transparent" />
        <h3 className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-2xl font-normal tracking-[-0.02em] text-[#f4f0e8] md:text-[1.65rem]">
          {title}
        </h3>
        <p className="mt-4 max-w-[40ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] font-normal leading-[1.75] tracking-[0.02em] text-[#b8c0cc]">
          {body}
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {pills.map((pill) => (
            <li key={pill}>
              <motion.span
                layout
                className="inline-flex rounded-full border border-[#00d4ff]/20 bg-[#06132b]/60 px-3 py-1 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] font-medium uppercase tracking-[0.18em] text-[#00d4ff]/90 transition-colors duration-500 group-hover:border-[#00d4ff]/35 group-hover:text-[#7ee8ff]"
                whileHover={{ scale: 1.03 }}
              >
                {pill}
              </motion.span>
            </li>
          ))}
        </ul>
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 shadow-[inset_0_0_0_1px_rgba(0,212,255,0.12)] transition-opacity duration-500 group-hover:opacity-100" />
    </motion.article>
  );

  if (href) {
    return (
      <Link href={href} id={id} className="block outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]/50">
        {card}
      </Link>
    );
  }

  return card;
}

export function Practices() {
  return (
    <section
      id="practices"
      className="relative scroll-mt-[88px] px-4 py-24 sm:px-6 sm:py-28 md:px-8 md:py-32 lg:px-10 lg:py-36 xl:px-12 2xl:px-16"
    >
      <div className="mx-auto max-w-[1400px]">
        <FadeUp>
          <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.42em] text-[#00d4ff]">
            Practices
          </p>
          <div className="mt-4 flex items-end gap-6">
            <h2 className="max-w-[18ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4.2vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]">
              Four disciplines. One accountable partnership.
            </h2>
            <span className="mb-2 hidden h-px min-w-[4rem] flex-1 bg-gradient-to-r from-[#00d4ff]/70 to-transparent md:block" />
          </div>
        </FadeUp>

        <Stagger className="mt-16 grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 md:gap-8 lg:mt-20" stagger={0.1}>
          {cards.map((c) => (
            <StaggerItem key={c.id}>
              <BentoCard {...c} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
