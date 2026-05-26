/** Simple Icons CDN slugs — https://cdn.simpleicons.org/{slug}/00D4FF */
export type TechLogoEntry = {
  name: string;
  slug?: string;
};

export const aiTechGroups: { label: string; items: TechLogoEntry[] }[] = [
  {
    label: "Model Providers",
    items: [
      { name: "OpenAI", slug: "openai" },
      { name: "Anthropic", slug: "anthropic" },
      { name: "Google Vertex", slug: "googlecloud" },
      { name: "Azure OpenAI", slug: "microsoftazure" },
      { name: "AWS Bedrock", slug: "amazonaws" },
      { name: "Cohere", slug: "cohere" },
    ],
  },
  {
    label: "Frameworks",
    items: [
      { name: "LangChain", slug: "langchain" },
      { name: "LlamaIndex", slug: "huggingface" },
      { name: "Semantic Kernel", slug: "microsoft" },
      { name: "Haystack" },
      { name: "Python", slug: "python" },
      { name: "TypeScript", slug: "typescript" },
    ],
  },
  {
    label: "Vector & Retrieval",
    items: [
      { name: "Pinecone", slug: "pinecone" },
      { name: "Weaviate", slug: "weaviate" },
      { name: "pgvector", slug: "postgresql" },
      { name: "Elasticsearch", slug: "elasticsearch" },
      { name: "Qdrant", slug: "qdrant" },
      { name: "Chroma", slug: "chromadb" },
    ],
  },
  {
    label: "Orchestration",
    items: [
      { name: "LangGraph", slug: "langchain" },
      { name: "Temporal", slug: "temporal" },
      { name: "Airflow", slug: "apacheairflow" },
      { name: "Kafka", slug: "apachekafka" },
      { name: "Redis", slug: "redis" },
      { name: "FastAPI", slug: "fastapi" },
    ],
  },
  {
    label: "Evaluation",
    items: [
      { name: "Ragas" },
      { name: "DeepEval" },
      { name: "LangSmith", slug: "langchain" },
      { name: "Weights & Biases", slug: "weightsandbiases" },
      { name: "OpenTelemetry", slug: "opentelemetry" },
      { name: "Prometheus", slug: "prometheus" },
    ],
  },
];

export { techLogoUrl } from "@/lib/we-tech-logos";
