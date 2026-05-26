"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FadeUp } from "@/components/ui/FadeUp";
import { openRoles, roleFilters, type RoleDepartment } from "@/lib/careers-data";
import { WorkContainer, WorkEyebrow, WorkRule } from "@/components/work/ui/WorkContainer";

const ease = [0.22, 1, 0.36, 1] as const;

function RoleCard({ role }: { role: (typeof openRoles)[number] }) {
  return (
    <motion.article
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.35, ease }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-[3px] border border-white/[0.08] bg-white/[0.02] p-6 transition-[border-color,box-shadow] duration-400 hover:border-[#00d4ff]/25 hover:shadow-[0_0_32px_rgba(0,212,255,0.08)] sm:p-8">
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-[#00d4ff]/50 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-medium uppercase tracking-[0.28em] text-[#00d4ff]">
              {role.departmentLabel}
            </p>
            <h3 className="mt-3 font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(1.35rem,2.5vw,1.75rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#f4f0e8] transition-colors duration-300 group-hover:text-[#7ee8ff]">
              {role.title}
            </h3>
            <p className="mt-4 max-w-[52ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.7] text-[#94a3b8]">
              {role.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/[0.08] bg-[#06132b]/80 px-3 py-1 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.16em] text-[#b8c0cc]">
                {role.location}
              </span>
              <span className="rounded-full border border-white/[0.08] bg-[#06132b]/80 px-3 py-1 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] uppercase tracking-[0.16em] text-[#b8c0cc]">
                {role.type}
              </span>
            </div>
          </div>
          <Link
            href="/#contact"
            className="group/btn inline-flex shrink-0 items-center gap-2 self-start font-[family-name:var(--font-inter),system-ui,sans-serif] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#00d4ff] transition-colors hover:text-[#7ee8ff]"
          >
            <span className="h-px w-6 bg-[#00d4ff]/60 transition-all group-hover/btn:w-10" />
            Apply
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export function CareersRoles() {
  const [active, setActive] = useState<RoleDepartment>("all");

  const filtered = useMemo(
    () =>
      active === "all" ? openRoles : openRoles.filter((r) => r.department === active),
    [active],
  );

  return (
    <section
      id="roles"
      className="relative scroll-mt-[88px] border-t border-white/[0.04] py-24 sm:py-32 md:py-40"
      aria-labelledby="careers-roles-heading"
    >
      <WorkContainer>
        <FadeUp>
          <WorkEyebrow>Open roles</WorkEyebrow>
          <h2
            id="careers-roles-heading"
            className="mt-5 max-w-[18ch] font-[family-name:var(--font-editorial),Georgia,serif] text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]"
          >
            Positions reserved for practitioners at the top of their craft.
          </h2>
          <WorkRule className="mt-8 max-w-[10rem]" />
        </FadeUp>

        <div
          className="mt-12 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter roles by department"
        >
          {roleFilters.map((filter) => {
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
                    ? "border-[#00d4ff]/40 bg-[#00d4ff]/10 text-[#f4f0e8] shadow-[0_0_24px_rgba(0,212,255,0.1)]"
                    : "border-white/[0.08] bg-white/[0.02] text-[#94a3b8] hover:border-[#00d4ff]/25 hover:text-[#e2e8f0]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-5 lg:mt-14">
          <AnimatePresence mode="popLayout">
            {filtered.map((role) => (
              <RoleCard key={role.id} role={role} />
            ))}
          </AnimatePresence>
          {filtered.length === 0 ? (
            <p className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] text-[#94a3b8]">
              No roles in this department at present.{" "}
              <Link href="/#contact" className="text-[#00d4ff] hover:text-[#7ee8ff]">
                Start a conversation
              </Link>{" "}
              — we hire ahead of listings for exceptional candidates.
            </p>
          ) : null}
        </div>
      </WorkContainer>
    </section>
  );
}
