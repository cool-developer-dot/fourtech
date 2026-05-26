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
    title: "LLM-Powered Applications",
    body: "Production-grade conversational and generative interfaces with prompt governance, access control, and human-in-the-loop escalation paths.",
    tags: ["Prompt versioning", "RBAC", "Audit trails", "Fallbacks"],
    image: "/practices/applied-ai/services/ai-service-llm.png",
    imageAlt: "LLM-powered enterprise application development",
  },
  {
    n: "02",
    title: "Retrieval-Augmented Generation",
    body: "Grounded answers from proprietary corpora — chunking strategy, hybrid search, and citation fidelity engineered for enterprise knowledge bases.",
    tags: ["Hybrid search", "Re-ranking", "Citations", "Freshness"],
    image: "/practices/applied-ai/services/ai-service-rag.png",
    imageAlt: "Retrieval-augmented generation systems",
  },
  {
    n: "03",
    title: "Intelligent Document Processing",
    body: "Structured extraction from contracts, filings, and operational documents — with validation pipelines and confidence scoring.",
    tags: ["OCR fusion", "Schema validation", "HITL review", "Batch jobs"],
    image: "/practices/applied-ai/services/ai-service-documents.png",
    imageAlt: "Intelligent document processing with AI",
  },
  {
    n: "04",
    title: "Agentic Workflows",
    body: "Multi-step reasoning systems with tool use, bounded autonomy, and termination guarantees — designed for regulated environments.",
    tags: ["Tool contracts", "State machines", "Timeouts", "Approvals"],
    image: "/practices/applied-ai/services/ai-service-agents.png",
    imageAlt: "Agentic AI workflow orchestration",
  },
  {
    n: "05",
    title: "AI Integration Into Existing Systems",
    body: "Embedding intelligence into CRM, ERP, and custom platforms without destabilising the systems your business already depends on.",
    tags: ["API gateways", "Event hooks", "Feature flags", "Shadow mode"],
    image: "/practices/applied-ai/services/ai-service-integration.png",
    imageAlt: "AI integration into enterprise systems",
  },
  {
    n: "06",
    title: "Evaluation & Observability",
    body: "Continuous eval suites, drift detection, and cost telemetry — so model behaviour is measurable, reviewable, and improvable over time.",
    tags: ["Golden sets", "LLM-as-judge", "Tracing", "Cost caps"],
    image: "/practices/applied-ai/services/ai-service-evaluation.png",
    imageAlt: "AI evaluation and observability platform",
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

export function AIServices() {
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
            Six disciplines we deploy for organisations that need AI to earn trust
            in production — each engagement scoped to measurable outcomes, not hype.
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
