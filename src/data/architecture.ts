/**
 * electrosky.ma architecture, taken from the public electrosky-infra repository
 * (README + docker-compose.yml). Rendered under the Full-stack & web projects.
 */
export const electroskyArchitecture = {
  title: "How electrosky.ma runs",
  caption:
    "Five Docker services on one VPS, none exposing a public port: all traffic goes through Caddy. From the public electrosky-infra repository.",
  repo: "https://github.com/abdessamad-blh/electrosky-infra",
  layers: [
    {
      label: "Clients",
      nodes: [
        { name: "Customers", detail: "Storefront · HTTPS" },
        { name: "Staff", detail: "Dashboard · HTTPS + WebSocket" },
      ],
    },
    {
      label: "Edge",
      nodes: [{ name: "Caddy", detail: "TLS + routing" }],
    },
    {
      label: "Services",
      nodes: [
        { name: "Next.js", detail: "Storefront + dashboard" },
        { name: "Fastify API", detail: "REST + Socket.io" },
        { name: "Mastra assistant", detail: "AI agent" },
      ],
    },
    {
      label: "Data & providers",
      nodes: [
        { name: "PostgreSQL 16", detail: "Store data · API" },
        { name: "Redis 7", detail: "Sessions, cart, rate limits · API" },
        { name: "SQLite", detail: "Chat memory · assistant" },
        { name: "Groq / Gemini", detail: "LLMs · assistant" },
      ],
    },
  ],
} as const;
