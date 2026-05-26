export type WorkCategory = "all" | "web" | "mobile" | "ai" | "design";

export type WorkMetric = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  max?: number;
  label: string;
};

export type FeaturedCaseStudy = {
  id: string;
  index: string;
  category: Exclude<WorkCategory, "all">;
  categoryLabel: string;
  client: string;
  title: string;
  narrative: string;
  capabilities: string[];
  metric: WorkMetric;
  image: string;
  imageAlt: string;
  align: "left" | "right";
};

export type ArchiveProject = {
  id: string;
  category: Exclude<WorkCategory, "all">;
  categoryLabel: string;
  title: string;
  subtitle: string;
  year: string;
  image: string;
  imageAlt: string;
};

export const workOutcomes = [
  {
    value: 40,
    suffix: "%",
    decimals: 0,
    max: 100,
    label: "Operational improvement across regulated platforms",
  },
  {
    value: 60,
    suffix: "%",
    decimals: 0,
    max: 100,
    label: "Performance increase on mission-critical workflows",
  },
  {
    value: 4.8,
    suffix: "",
    decimals: 1,
    max: 5,
    label: "Weighted satisfaction among executive sponsors",
  },
  {
    value: 12,
    suffix: "M+",
    decimals: 0,
    label: "Interactions processed monthly at peak scale",
  },
] as const;

export const workTrust = {
  partners: [
    "Global financial institutions",
    "National healthcare networks",
    "Enterprise SaaS operators",
    "Public-sector technology programs",
    "Industrial field operations",
    "Institutional product portfolios",
  ],
  testimonial: {
    quote:
      "FourTech brought the discipline of a technology firm and the taste of a design studio. They delivered under regulatory pressure without compromising architecture or experience.",
    attribution: "Chief Technology Officer",
    context: "Fortune 500 financial services",
  },
  metrics: [
    { value: "8+", label: "Years average engagement length" },
    { value: "94%", label: "Programs renewed or expanded" },
    { value: "0", label: "Tolerance for theatrical delivery" },
  ],
} as const;

export const featuredCaseStudies: FeaturedCaseStudy[] = [
  {
    id: "regulated-infrastructure",
    index: "01",
    category: "web",
    categoryLabel: "Web engineering",
    client: "Institutional clearing",
    title: "A clearing platform rebuilt for throughput and audit certainty.",
    narrative:
      "Contract-first architecture, unified observability, and release discipline aligned to the risk profile of a regulated operator — delivered without compromising daily settlement windows.",
    capabilities: ["Strangler migration", "Contract-first APIs", "SLO design", "Audit trails"],
    metric: {
      value: 40,
      suffix: "%",
      decimals: 0,
      max: 100,
      label: "Reduction in incident-class defects year over year",
    },
    image: "/work/work-regulated-infrastructure.png",
    imageAlt: "Secure financial infrastructure and institutional data systems",
    align: "left",
  },
  {
    id: "national-operator",
    index: "02",
    category: "mobile",
    categoryLabel: "Mobile engineering",
    client: "National operator",
    title: "Field operations orchestrated across disconnected networks.",
    narrative:
      "Offline resilience, cryptographic device trust, and a design system that carried operational clarity into environments where failure is measured in hours, not pixels.",
    capabilities: ["Offline-first", "Device trust", "Design system", "Edge sync"],
    metric: {
      value: 60,
      suffix: "%",
      decimals: 0,
      max: 100,
      label: "Faster cycle time on critical field workflows",
    },
    image: "/work/work-national-operator.png",
    imageAlt: "Field operations on rugged mobile devices at remote infrastructure",
    align: "right",
  },
  {
    id: "healthcare-network",
    index: "03",
    category: "web",
    categoryLabel: "Web engineering",
    client: "Healthcare network",
    title: "Patient scheduling scaled to national demand.",
    narrative:
      "Event-driven architecture, HIPAA-aligned audit trails, and edge caching that reduced latency for rural clinics operating on constrained networks.",
    capabilities: ["Event mesh", "HIPAA alignment", "Edge caching", "National scale"],
    metric: {
      value: 60,
      suffix: "%",
      decimals: 0,
      max: 100,
      label: "Reduction in booking abandonment",
    },
    image: "/work/work-healthcare-network.png",
    imageAlt: "National healthcare scheduling and connected care systems",
    align: "left",
  },
  {
    id: "enterprise-saas",
    index: "04",
    category: "web",
    categoryLabel: "Web engineering",
    client: "Enterprise SaaS",
    title: "Adoption lifted through restraint — not novelty.",
    narrative:
      "We reframed onboarding, tightened information architecture, and instrumented product telemetry so leadership could see truth, not theatre — during peak acquisition traffic.",
    capabilities: ["Product telemetry", "Onboarding IA", "Reliability engineering", "Executive reporting"],
    metric: {
      value: 99.9,
      suffix: "%",
      decimals: 1,
      max: 100,
      label: "Uptime across a twelve-month window",
    },
    image: "/work/work-enterprise-saas.png",
    imageAlt: "Enterprise SaaS analytics and platform reliability operations",
    align: "right",
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    id: "ai-knowledge",
    category: "ai",
    categoryLabel: "Applied AI",
    title: "Grounded knowledge systems",
    subtitle: "RAG architecture for institutional corpora",
    year: "2025",
    image: "/work/work-ai-platform.png",
    imageAlt: "Applied AI knowledge platform command center",
  },
  {
    id: "mobile-consumer",
    category: "mobile",
    categoryLabel: "Mobile",
    title: "Consumer-grade mobile platform",
    subtitle: "Native polish with release discipline",
    year: "2024",
    image: "/work/work-mobile-platform.png",
    imageAlt: "Premium mobile product engineering studio",
  },
  {
    id: "design-system",
    category: "design",
    categoryLabel: "Product design",
    title: "Institutional design system",
    subtitle: "Tokens, components, and governance at scale",
    year: "2024",
    image: "/work/work-design-system.png",
    imageAlt: "Luxury product design system documentation",
  },
  {
    id: "financial-portal",
    category: "web",
    categoryLabel: "Web",
    title: "Core banking modernisation",
    subtitle: "Strangler migration without downtime",
    year: "2024",
    image: "/practices/web-engineering/engagements/we-engagement-financial.png",
    imageAlt: "Core banking portal modernisation",
  },
  {
    id: "saas-reliability",
    category: "web",
    categoryLabel: "Web",
    title: "Platform reliability programme",
    subtitle: "SLO frameworks and observability standards",
    year: "2023",
    image: "/practices/web-engineering/engagements/we-engagement-saas.png",
    imageAlt: "Enterprise SaaS reliability engineering",
  },
  {
    id: "document-intelligence",
    category: "ai",
    categoryLabel: "Applied AI",
    title: "Document intelligence pipeline",
    subtitle: "Structured extraction with human review",
    year: "2023",
    image: "/practices/applied-ai/services/ai-service-documents.png",
    imageAlt: "Intelligent document processing systems",
  },
];

export const workFilters: { id: WorkCategory; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "ai", label: "Applied AI" },
  { id: "design", label: "Design" },
];

export const philosophyPillars = [
  {
    title: "Outcomes before artifacts",
    body: "We scope engagements to measurable business results — not deliverable counts, slide decks, or feature theatre.",
  },
  {
    title: "Architecture with taste",
    body: "Engineering discipline and design craft are inseparable. Systems must be operable, legible, and worthy of institutional trust.",
  },
  {
    title: "Partnership at the executive layer",
    body: "We work alongside CTOs, product leaders, and operating committees — translating complexity into decisions leadership can defend.",
  },
] as const;
