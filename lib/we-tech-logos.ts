/** Simple Icons CDN slugs — https://cdn.simpleicons.org/{slug}/00D4FF */
export type TechLogoEntry = {
  name: string;
  slug?: string;
};

export const weTechGroups: { label: string; items: TechLogoEntry[] }[] = [
  {
    label: "Frameworks",
    items: [
      { name: "Next.js", slug: "nextdotjs" },
      { name: "React", slug: "react" },
      { name: "Node.js", slug: "nodedotjs" },
      { name: "NestJS", slug: "nestjs" },
      { name: ".NET", slug: "dotnet" },
      { name: "Spring", slug: "spring" },
    ],
  },
  {
    label: "Languages",
    items: [
      { name: "TypeScript", slug: "typescript" },
      { name: "Python", slug: "python" },
      { name: "Go", slug: "go" },
      { name: "C#", slug: "csharp" },
      { name: "SQL", slug: "postgresql" },
      { name: "GraphQL", slug: "graphql" },
    ],
  },
  {
    label: "Infrastructure",
    items: [
      { name: "AWS", slug: "amazonaws" },
      { name: "Azure", slug: "microsoftazure" },
      { name: "GCP", slug: "googlecloud" },
      { name: "Kubernetes", slug: "kubernetes" },
      { name: "Terraform", slug: "terraform" },
      { name: "Vercel", slug: "vercel" },
    ],
  },
  {
    label: "Databases",
    items: [
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "Redis", slug: "redis" },
      { name: "Elasticsearch", slug: "elasticsearch" },
      { name: "DynamoDB", slug: "amazondynamodb" },
      { name: "Snowflake", slug: "snowflake" },
    ],
  },
  {
    label: "Practices",
    items: [
      { name: "Domain-Driven Design" },
      { name: "Event-Driven", slug: "apachekafka" },
      { name: "TDD", slug: "vitest" },
      { name: "SRE", slug: "grafana" },
      { name: "WCAG 2.2", slug: "w3c" },
      { name: "OpenTelemetry", slug: "opentelemetry" },
    ],
  },
];

export function techLogoUrl(slug: string) {
  return `https://cdn.simpleicons.org/${slug}/00D4FF`;
}
