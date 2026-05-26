"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FadeUp } from "@/components/ui/FadeUp";

const articles = [
  {
    k: "1",
    cat: "Engineering",
    title: "The quiet cost of unowned architecture decisions.",
    read: "12 min",
    image: "/insights/insight-engineering.png",
    imageAlt: "Modern enterprise architecture and infrastructure environment",
  },
  {
    k: "2",
    cat: "Applied AI",
    title: "Governance as a product surface, not a policy PDF.",
    read: "9 min",
    image: "/insights/insight-applied-ai.png",
    imageAlt: "Governed AI decision support in an executive workspace",
  },
  {
    k: "3",
    cat: "Design",
    title: "Luxury is legibility under pressure.",
    read: "7 min",
    image: "/insights/insight-design.png",
    imageAlt: "Refined product interface emphasizing clarity and hierarchy",
  },
  {
    k: "4",
    cat: "Leadership",
    title: "What we measure when we claim velocity.",
    read: "11 min",
    image: "/insights/insight-leadership.png",
    imageAlt: "Leadership perspective on technology velocity and outcomes",
  },
] as const;

function ArticleCard({
  cat,
  title,
  read,
  image,
  imageAlt,
}: {
  cat: string;
  title: string;
  read: string;
  image: string;
  imageAlt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [2.5, -2.5]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-3, 3]), { stiffness: 120, damping: 18 });

  function onMove(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group relative w-[min(100vw-2rem,380px)] shrink-0 snap-start sm:w-[400px] lg:w-[420px]"
    >
      <div className="relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[3px] border border-white/[0.08] bg-[#06132b] shadow-[0_28px_72px_rgba(0,0,0,0.42)] backdrop-blur-md transition-[box-shadow] duration-500 group-hover:shadow-[0_36px_90px_rgba(0,0,0,0.55),0_0_0_1px_rgba(0,212,255,0.18)]">
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 85vw, 420px"
            className="object-cover object-center transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:brightness-[1.06] group-hover:saturate-[1.08]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06132b] via-[#06132b]/40 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,212,255,0.2),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <p className="absolute left-6 top-5 z-10 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] font-medium uppercase tracking-[0.3em] text-[#00d4ff] drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]">
            {cat}
          </p>
        </div>

        <div className="relative flex flex-1 flex-col p-8 pt-6">
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,212,255,0.06),transparent_55%)]" />
          </div>
          <h3 className="relative z-10 flex-1 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[1.35rem] font-medium leading-snug tracking-[-0.015em] text-[#f4f0e8] transition-colors duration-300 group-hover:text-white sm:text-[1.45rem]">
            {title}
          </h3>
          <div className="relative z-10 mt-8 flex items-center justify-between border-t border-white/[0.06] pt-6">
          <span className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] uppercase tracking-[0.22em] text-[#b8c0cc]">
            {read} read
          </span>
          <span className="text-[#00d4ff]/80 transition-transform duration-500 group-hover:translate-x-0.5">
            →
          </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Insights() {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max <= 0 ? 1 : el.scrollLeft / max);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="insights"
      className="relative scroll-mt-[88px] px-0 py-24 sm:py-28 md:py-32 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/25 to-transparent" />
      <div className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <FadeUp>
            <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.42em] text-[#00d4ff]">
              Insights
            </p>
            <h2 className="mt-4 max-w-[18ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]">
              Writing for operators, not spectators.
            </h2>
          </FadeUp>
          <p className="max-w-[36ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.75] text-[#b8c0cc] sm:text-right">
            Long-form notes on engineering judgment, product taste, and the unglamorous work behind durable software.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[1400px]">
          <div className="h-px w-full bg-gradient-to-r from-[#00d4ff]/25 via-white/[0.06] to-transparent" />
          <div
            className="relative mt-3 h-0.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
            role="progressbar"
            aria-valuenow={Math.round(progress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Horizontal reading progress"
          >
            <motion.div
              className="h-full w-full origin-left bg-gradient-to-r from-[#00d4ff]/40 to-[#00d4ff]/85"
              initial={false}
              animate={{ scaleX: Math.max(0.02, progress) }}
              transition={{ type: "tween", duration: 0.12, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        className="mt-12 flex gap-6 overflow-x-auto overscroll-x-contain px-4 pb-4 pt-2 [scrollbar-width:thin] sm:gap-7 sm:px-6 md:px-8 lg:mt-16 lg:gap-8 lg:px-10 xl:px-12 2xl:px-16"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {articles.map((a) => (
          <ArticleCard key={a.k} {...a} />
        ))}
      </div>
    </section>
  );
}
