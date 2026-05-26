"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
import { FadeUp } from "@/components/ui/FadeUp";
import {
  archiveProjects,
  workFilters,
  type WorkCategory,
} from "@/lib/work-data";
import { WorkContainer, WorkEyebrow, WorkRule } from "../ui/WorkContainer";

const ease = [0.22, 1, 0.36, 1] as const;

function ArchiveCard({
  project,
}: {
  project: (typeof archiveProjects)[number];
}) {
  return (
    <motion.article
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.45, ease }}
      className="group/card relative"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] border border-white/[0.08] bg-[#040d1a]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.05] group-hover/card:brightness-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06132b]/95 via-[#06132b]/25 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_var(--mx,50%)_var(--my,30%),rgba(0,212,255,0.18),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
        <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-5 py-4">
          <span className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.24em] text-[#00d4ff]">
            {project.categoryLabel}
          </span>
          <span className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] tabular-nums tracking-[0.2em] text-[#94a3b8]">
            {project.year}
          </span>
        </div>
      </div>

      <div className="relative pt-6">
        <h3 className="font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(1.25rem,2vw,1.65rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#f4f0e8] transition-[color,transform] duration-300 group-hover/card:translate-x-0.5 group-hover/card:text-[#7ee8ff]">
          {project.title}
        </h3>
        <p className="mt-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.65] text-[#94a3b8]">
          {project.subtitle}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] font-semibold uppercase tracking-[0.22em] text-[#00d4ff]/0 transition-all duration-400 group-hover/card:text-[#00d4ff]">
          <span className="h-px w-0 bg-[#00d4ff] transition-all duration-400 group-hover/card:w-6" />
          View case
        </span>
      </div>
    </motion.article>
  );
}

export function WorkGrid() {
  const [active, setActive] = useState<WorkCategory>("all");

  const filtered = useMemo(
    () =>
      active === "all"
        ? archiveProjects
        : archiveProjects.filter((p) => p.category === active),
    [active],
  );

  return (
    <section
      id="archive"
      className="relative scroll-mt-[88px] border-t border-white/[0.04] py-24 sm:py-32 md:py-40"
      aria-labelledby="work-archive-heading"
    >
      <WorkContainer>
        <FadeUp>
          <WorkEyebrow>Project archive</WorkEyebrow>
          <h2
            id="work-archive-heading"
            className="mt-5 max-w-[20ch] font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]"
          >
            A refined index of consequential work.
          </h2>
          <WorkRule className="mt-8 max-w-[10rem]" />
        </FadeUp>

        <div
          className="mt-12 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by practice"
        >
          {workFilters.map((filter) => {
            const selected = active === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(filter.id)}
                className={`rounded-full border px-4 py-2 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                  selected
                    ? "border-[#00d4ff]/40 bg-[#00d4ff]/10 text-[#f4f0e8] shadow-[0_0_24px_rgba(0,212,255,0.12)]"
                    : "border-white/[0.08] bg-white/[0.02] text-[#94a3b8] hover:border-[#00d4ff]/25 hover:text-[#e2e8f0]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ArchiveCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </div>
      </WorkContainer>
    </section>
  );
}
