"use client";

import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { DepthCard } from "../ui/DepthCard";
import {
  Eyebrow,
  GoldRuleH,
  SectionAtmosphere,
  SectionContainer,
} from "../ui/SectionAtmosphere";

const services = [
  {
    n: "01",
    title: "New SaaS Platforms",
    body: "Greenfield products architected for multi-tenant scale, contract-first APIs, and release discipline from day one.",
    tags: ["Multi-tenant", "Domain modeling", "Release trains"],
    image: "/practices/web-engineering/services/we-service-saas.png",
    imageAlt: "Enterprise SaaS platform engineering environment",
  },
  {
    n: "02",
    title: "Migration & Modernisation",
    body: "Strangler patterns, data continuity, and phased cutovers that protect revenue while retiring legacy risk.",
    tags: ["Strangler fig", "Data migration", "Parallel run"],
    image: "/practices/web-engineering/services/we-service-migration.png",
    imageAlt: "Legacy to modern platform migration",
  },
  {
    n: "03",
    title: "Performance & Reliability",
    body: "Core Web Vitals, caching strategy, and observability woven into architecture — not bolted on after launch.",
    tags: ["SLO design", "Edge strategy", "Load testing"],
    image: "/practices/web-engineering/services/we-service-performance.png",
    imageAlt: "Performance and reliability observability",
  },
  {
    n: "04",
    title: "Headless Commerce",
    body: "Composable storefronts and orchestration layers that keep merchandising agile without sacrificing platform integrity.",
    tags: ["Composable", "OMS integration", "PCI scope"],
    image: "/practices/web-engineering/services/we-service-commerce.png",
    imageAlt: "Headless commerce platform engineering",
  },
  {
    n: "05",
    title: "Internal Tools & Dashboards",
    body: "Operational interfaces for teams under pressure — clarity, permissions, and audit trails built in.",
    tags: ["Role-based access", "Workflow", "Audit logs"],
    image: "/practices/web-engineering/services/we-service-internal-tools.png",
    imageAlt: "Internal operations dashboard software",
  },
  {
    n: "06",
    title: "API & Integration Engineering",
    body: "Versioned contracts, event-driven boundaries, and integration hubs that survive partner and vendor churn.",
    tags: ["OpenAPI", "Event mesh", "Idempotency"],
    image: "/practices/web-engineering/services/we-service-api.png",
    imageAlt: "API and integration engineering",
  },
] as const;

function ServiceCard({
  n,
  title,
  body,
  tags,
  image,
  imageAlt,
}: (typeof services)[number]) {
  return (
    <DepthCard className="flex min-h-0 flex-col overflow-hidden p-0">
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:brightness-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061120] via-[#061120]/35 to-transparent" />
        <span
          className="pointer-events-none absolute -right-1 top-2 z-10 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(3rem,10vw,5rem)] font-normal leading-none text-[#00d4ff]/[0.12]"
          aria-hidden
        >
          {n}
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-8 md:p-9">
        <div className="mb-4 h-px w-10 bg-gradient-to-r from-[#00d4ff]/90 to-transparent" />
        <h3 className="font-[family-name:var(--font-inter),system-ui,sans-serif] text-xl font-medium tracking-[-0.02em] text-[#f4f0e8] md:text-[1.35rem]">
          {title}
        </h3>
        <p className="mt-3 max-w-[38ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[13px] leading-[1.75] tracking-[0.02em] text-[#b8c0cc]">
          {body}
        </p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-6">
          {tags.map((tag) => (
            <li key={tag}>
              <span className="inline-flex rounded-full border border-[#00d4ff]/20 bg-[#061120]/70 px-3 py-1 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[9px] font-medium uppercase tracking-[0.18em] text-[#00d4ff]/90 transition-colors duration-500 group-hover:border-[#00d4ff]/35 group-hover:text-[#7ee8ff]">
                {tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </DepthCard>
  );
}

export function WEServices() {
  return (
    <SectionAtmosphere
      id="services"
      className="scroll-mt-[88px] border-t border-white/[0.04] py-24 sm:py-28 md:py-32 lg:py-40"
      gridOpacity={0.28}
    >
      <SectionContainer>
        <div className="max-w-[52rem]">
          <Eyebrow>Capabilities</Eyebrow>
          <h2 className="mt-4 font-[family-name:var(--font-inter),system-ui,sans-serif] text-[clamp(2rem,4.2vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#f4f0e8]">
            What We Build
          </h2>
          <GoldRuleH className="mt-6 max-w-[14rem]" />
          <p className="mt-8 max-w-[48ch] font-[family-name:var(--font-inter),system-ui,sans-serif] text-[14px] leading-[1.75] text-[#b8c0cc]">
            Six disciplines we deploy repeatedly for enterprises that need platforms
            to endure — each engagement scoped to outcomes, not feature lists.
          </p>
        </div>

        <Stagger
          className="mt-16 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 md:gap-7 lg:mt-20 xl:grid-cols-3"
          stagger={0.08}
        >
          {services.map((s) => (
            <StaggerItem key={s.n}>
              <ServiceCard {...s} />
            </StaggerItem>
          ))}
        </Stagger>
      </SectionContainer>
    </SectionAtmosphere>
  );
}
