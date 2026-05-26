export type RoleDepartment = "all" | "engineering" | "design" | "ai" | "operations";

export type JobRole = {
  id: string;
  title: string;
  department: Exclude<RoleDepartment, "all">;
  departmentLabel: string;
  location: string;
  type: string;
  summary: string;
};

export const roleFilters: { id: RoleDepartment; label: string }[] = [
  { id: "all", label: "All roles" },
  { id: "engineering", label: "Engineering" },
  { id: "design", label: "Design" },
  { id: "ai", label: "Applied AI" },
  { id: "operations", label: "Operations" },
];

export const whyPillars = [
  {
    title: "Meaningful engineering work",
    body: "You will build platforms, products, and systems that institutions depend on — not experiments destined for a slide deck.",
  },
  {
    title: "Ownership with clarity",
    body: "Small, accountable teams with explicit authority lines. Decisions are made close to the work, with executive alignment when it matters.",
  },
  {
    title: "Operational excellence",
    body: "We measure success in reliability, adoption, and outcomes — supported by observability, release discipline, and architectural rigour.",
  },
  {
    title: "Craftsmanship as standard",
    body: "Engineering and design are inseparable here. Taste, precision, and maintainability are non-negotiable parts of delivery.",
  },
] as const;

export const cultureStandards = [
  {
    title: "How teams collaborate",
    body: "Cross-functional pods pair senior engineers, designers, and practice leads — with rituals built for clarity, not ceremony.",
  },
  {
    title: "Engineering principles",
    body: "Contract-first boundaries, testable architecture, and operability designed in from the first sprint — not retrofitted under pressure.",
  },
  {
    title: "Design standards",
    body: "Systems thinking, accessibility, and implementation fidelity — design decisions survive contact with production code.",
  },
  {
    title: "Communication philosophy",
    body: "Direct, documented, and respectful. We write for operators and executives alike — ambiguity is treated as technical debt.",
  },
  {
    title: "Execution quality",
    body: "Scope is disciplined. Delivery is predictable. We protect deep work and hold the bar when timelines compress.",
  },
] as const;

export const openRoles: JobRole[] = [
  {
    id: "senior-web-engineer",
    title: "Senior Web Engineer",
    department: "engineering",
    departmentLabel: "Web Engineering",
    location: "United States · Remote-first",
    type: "Full-time",
    summary: "Lead enterprise web platforms, migrations, and integration architecture for regulated and high-scale clients.",
  },
  {
    id: "senior-mobile-engineer",
    title: "Senior Mobile Engineer",
    department: "engineering",
    departmentLabel: "Mobile Engineering",
    location: "United States · Remote-first",
    type: "Full-time",
    summary: "Ship native and cross-platform products with release discipline, offline resilience, and platform-grade polish.",
  },
  {
    id: "applied-ai-engineer",
    title: "Applied AI Engineer",
    department: "ai",
    departmentLabel: "Applied AI",
    location: "United States · Hybrid",
    type: "Full-time",
    summary: "Build production LLM systems, RAG pipelines, and evaluation frameworks with governance and measurable outcomes.",
  },
  {
    id: "principal-product-designer",
    title: "Principal Product Designer",
    department: "design",
    departmentLabel: "Product Design",
    location: "United States · Remote-first",
    type: "Full-time",
    summary: "Own end-to-end product experience, design systems, and design-engineering handoff for institutional clients.",
  },
  {
    id: "staff-platform-engineer",
    title: "Staff Platform Engineer",
    department: "engineering",
    departmentLabel: "Web Engineering",
    location: "United States · Remote-first",
    type: "Full-time",
    summary: "Define platform architecture, SLO frameworks, and reliability standards across multi-year engagements.",
  },
  {
    id: "engagement-lead",
    title: "Engagement Lead",
    department: "operations",
    departmentLabel: "Delivery",
    location: "United States · Hybrid",
    type: "Full-time",
    summary: "Partner with client executives to align roadmaps, risk posture, and delivery rhythm across practice teams.",
  },
];

export const hiringSteps = [
  {
    step: "01",
    title: "Introduction",
    body: "A disciplined conversation to confirm mutual fit, scope appetite, and the calibre of work you want to own.",
  },
  {
    step: "02",
    title: "Conversation",
    body: "Practice leads explore how you think — trade-offs, communication, and the environments where you do your best work.",
  },
  {
    step: "03",
    title: "Technical evaluation",
    body: "Structured assessment aligned to the role — architecture, craft, and judgement under realistic constraints.",
  },
  {
    step: "04",
    title: "Collaboration discussion",
    body: "Meet the team you would work alongside. We evaluate how you elevate others and operate in high-stakes delivery.",
  },
  {
    step: "05",
    title: "Offer & onboarding",
    body: "Clear terms, intentional onboarding, and immediate access to the standards, systems, and clients we serve.",
  },
] as const;

export const environmentPanels = [
  {
    title: "Deep work",
    body: "Protected focus time for architecture, implementation, and review — without performative busyness.",
    image: "/careers/careers-environment-focus.png",
    imageAlt: "Engineers in focused deep work at a premium technology studio",
  },
  {
    title: "Collaboration with intent",
    body: "Working sessions designed to resolve decisions — pairing, design critiques, and executive readouts with purpose.",
    image: "/careers/careers-environment-collaboration.png",
    imageAlt: "Senior practitioners in disciplined collaboration",
  },
  {
    title: "Craft at the keyboard",
    body: "We respect the details — code, interfaces, and operational runbooks that survive years of change.",
    image: "/careers/careers-environment-craft.png",
    imageAlt: "Craftsmanship and precision at the workstation",
  },
] as const;
