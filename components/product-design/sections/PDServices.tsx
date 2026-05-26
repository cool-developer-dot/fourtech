"use client";

import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/ui/FadeUp";
import { DepthCard } from "@/components/web-engineering/ui/DepthCard";
import {
  Eyebrow,
  GoldRuleH,
  SectionAtmosphere,
  SectionContainer,
} from "@/components/web-engineering/ui/SectionAtmosphere";

const services = [
  {
    n: "01",
    title: "Product & UX Design",
    body: "End-to-end product experiences — information architecture, interaction design, and interface craft aligned to business outcomes and user reality.",
    tags: ["Journey mapping", "IA", "Interaction", "Visual hierarchy"],
    image: "/practices/product-design/services/pd-service-ux.png",
    imageAlt: "Product and UX design studio work",
  },
  {
    n: "02",
    title: "Design Systems",
    body: "Token architecture, component libraries, and documentation that scale across teams — built for implementation, not presentation decks.",
    tags: ["Tokens", "Components", "Figma libraries", "Governance"],
    image: "/practices/product-design/services/pd-service-design-system.png",
    imageAlt: "Enterprise design system development",
  },
  {
    n: "03",
    title: "Brand & Identity",
    body: "Institutional visual language for digital products — restrained, coherent, and engineered to survive years of feature growth.",
    tags: ["Typography", "Color systems", "Art direction", "Guidelines"],
    image: "/practices/product-design/services/pd-service-brand.png",
    imageAlt: "Brand and identity design for digital products",
  },
  {
    n: "04",
    title: "User Research",
    body: "Qualitative and quantitative insight that informs decisions — contextual inquiry, usability testing, and synthesis leadership teams can act on.",
    tags: ["Interviews", "Usability", "Analytics", "Synthesis"],
    image: "/practices/product-design/services/pd-service-research.png",
    imageAlt: "User research and usability testing",
  },
  {
    n: "05",
    title: "Design-Engineering Handoff",
    body: "Specifications, prototypes, and pairing rituals that eliminate ambiguity — design and engineering speaking the same language from sprint one.",
    tags: ["Specs", "Prototypes", "QA pairing", "Storybook"],
    image: "/practices/product-design/services/pd-service-handoff.png",
    imageAlt: "Design and engineering handoff collaboration",
  },
  {
    n: "06",
    title: "Design Audits",
    body: "Independent assessment of usability, accessibility, and system coherence — actionable recommendations ranked by impact and effort.",
    tags: ["Heuristic review", "WCAG", "Debt mapping", "Roadmap"],
    image: "/practices/product-design/services/pd-service-audit.png",
    imageAlt: "Design audit and accessibility review",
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

export function PDServices() {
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
            Six disciplines we deploy for organisations that need design to scale with
            integrity — each engagement scoped to outcomes, not deliverable counts.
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
