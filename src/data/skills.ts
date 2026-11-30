import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    skills: ["TypeScript", "React", "Next.js (App Router)", "Tailwind CSS", "React Native / Expo"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Fastify", "Express", "PHP / Laravel", "Python", "REST & GraphQL", "Socket.io"],
  },
  {
    name: "Data",
    skills: ["Databricks", "PySpark", "Spark SQL", "Delta Lake", "Unity Catalog", "PostgreSQL", "MySQL", "Redis", "MongoDB", "Prisma"],
  },
  {
    name: "AI & automation",
    skills: ["LLM agents & tool calling", "Mastra", "LLM APIs (Claude, Gemini, Groq, OpenAI)", "n8n", "MCP", "Claude Code"],
  },
  {
    name: "DevOps",
    skills: ["Docker & Compose", "Linux VPS", "Caddy", "Nginx", "Git"],
  },
  {
    name: "Web & SEO",
    skills: ["Technical SEO", "Search Console & Analytics", "WordPress", "Shopify"],
  },
];
