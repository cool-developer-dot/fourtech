/** Simple Icons CDN slugs — https://simpleicons.org */
export type TechBrand = {
  name: string;
  slug: string;
  /** Brand hex for Simple Icons CDN */
  color: string;
};

export const techBrandMap: Record<string, TechBrand> = {
  "Next.js": { name: "Next.js", slug: "nextdotjs", color: "FFFFFF" },
  React: { name: "React", slug: "react", color: "61DAFB" },
  "Node.js": { name: "Node.js", slug: "nodedotjs", color: "339933" },
  NestJS: { name: "NestJS", slug: "nestjs", color: "E0234E" },
  ".NET": { name: ".NET", slug: "dotnet", color: "512BD4" },
  Spring: { name: "Spring", slug: "spring", color: "6DB33F" },
  TypeScript: { name: "TypeScript", slug: "typescript", color: "3178C6" },
  Python: { name: "Python", slug: "python", color: "3776AB" },
  Go: { name: "Go", slug: "go", color: "00ADD8" },
  "C#": { name: "C#", slug: "csharp", color: "239120" },
  SQL: { name: "SQL", slug: "postgresql", color: "4169E1" },
  GraphQL: { name: "GraphQL", slug: "graphql", color: "E10098" },
  AWS: { name: "AWS", slug: "amazonwebservices", color: "FF9900" },
  Azure: { name: "Azure", slug: "microsoftazure", color: "0078D4" },
  GCP: { name: "GCP", slug: "googlecloud", color: "4285F4" },
  Kubernetes: { name: "Kubernetes", slug: "kubernetes", color: "326CE5" },
  Terraform: { name: "Terraform", slug: "terraform", color: "844FBA" },
  Vercel: { name: "Vercel", slug: "vercel", color: "FFFFFF" },
  PostgreSQL: { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
  MongoDB: { name: "MongoDB", slug: "mongodb", color: "47A248" },
  Redis: { name: "Redis", slug: "redis", color: "FF4438" },
  Elasticsearch: { name: "Elasticsearch", slug: "elasticsearch", color: "005571" },
  DynamoDB: { name: "DynamoDB", slug: "amazondynamodb", color: "4053D6" },
  Snowflake: { name: "Snowflake", slug: "snowflake", color: "29B5E8" },
  "Domain-Driven Design": { name: "Domain-Driven Design", slug: "uml", color: "00D4FF" },
  "Event-Driven": { name: "Event-Driven", slug: "apachekafka", color: "FFFFFF" },
  TDD: { name: "TDD", slug: "jest", color: "C21325" },
  SRE: { name: "SRE", slug: "prometheus", color: "E6522C" },
  "WCAG 2.2": { name: "WCAG 2.2", slug: "w3c", color: "005A9C" },
  OpenTelemetry: { name: "OpenTelemetry", slug: "opentelemetry", color: "FFFFFF" },
};

export function techIconUrl(slug: string, color: string) {
  return `https://cdn.simpleicons.org/${slug}/${color}`;
}
