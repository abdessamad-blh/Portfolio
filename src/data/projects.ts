import type { Project, ProjectGroup } from "./types";

/** Project groups, shown in this order. Projects appear in their group in list order. */
export const projectGroups: ProjectGroup[] = [
  {
    id: "web",
    title: "Full-stack & web",
    description: "Production web platforms, from database to deployment.",
  },
  {
    id: "ai",
    title: "AI & automation",
    description: "AI agents and workflows running on real data.",
  },
  {
    id: "data",
    title: "Data engineering",
    description: "Pipelines and analytics on real-world datasets.",
  },
  {
    id: "infra",
    title: "Infrastructure",
    description: "Self-hosted services I run in production.",
  },
];

/** Shown under the Projects heading. */
export const projectsIntro =
  "Projects that are live today. I've built or contributed to 20+ websites; some are no longer online, so they aren't listed here.";

/**
 * Featured projects, shown in this order.
 * Images live in /public/projects (WebP, 1200×750 + a 640px copy). To add a new
 * screenshot, drop it in ./images-src and run `npm run images`.
 */
export const projects: Project[] = [
  {
    slug: "electrosky",
    category: "web",
    title: "electrosky.ma",
    summary:
      "Click-and-collect e-commerce platform for an electronics store in Rabat, with a full back office.",
    role: "Sole developer: architecture, frontend, API, database, security and deployment.",
    stack: ["Next.js 15", "TypeScript", "Fastify", "PostgreSQL 16", "Prisma", "Redis 7", "Socket.io", "Docker", "Caddy"],
    result:
      "5 Docker services in production · 15+ table schema · real-time order alerts · stock and supplier tracking · RBAC, 2FA, rate limiting and activity log.",
    image: {
      // src: "/projects/electrosky.webp",
      src: "/projects/electrosky-hero1.jpg",
      alt: "Electro Sky storefront homepage showing a TV promotion banner and product categories",
      width: 1200,
      height: 750,
    },
    links: {
      live: "https://electrosky.ma",
      github: "https://github.com/abdessamad-blh/electrosky-infra",
      githubLabel: "Infra repo",
    },
  },
  {
    slug: "ai-shopping-assistant",
    category: "ai",
    title: "AI shopping assistant",
    summary: "AI agent on electrosky.ma that answers customers from the real product catalog.",
    role: "Designed, built and deployed it alone.",
    stack: ["TypeScript", "Mastra", "Groq", "Google Gemini", "SQLite", "Docker", "Caddy"],
    result:
      "Live since Nov 2026 · answers in French, English, Arabic and Darija · tool calls (searchProducts, checkStock) so it never invents products · automatic provider failover.",
    image: {
      src: "/projects/ai-shopping-assistant.webp",
      alt: "Electro Sky storefront with the AI assistant open, recommending an in-stock Samsung monitor and sharing its product link",
      width: 1200,
      height: 750,
    },
    links: {
      live: "https://electrosky.ma",
      github: "https://github.com/abdessamad-blh/electrosky-infra",
      githubLabel: "Infra repo",
    },
  },
  {
    slug: "olist-lakehouse",
    category: "data",
    title: "Olist Lakehouse (Databricks)",
    summary: "End-to-end medallion lakehouse on ~100,000 real e-commerce orders from the Olist dataset.",
    role: "Built the full pipeline alone as a data engineering project.",
    stack: ["Databricks", "PySpark", "Spark SQL", "Delta Lake", "Unity Catalog", "Lakeflow Jobs", "AI/BI Dashboards"],
    result:
      "9 bronze → 7 silver → 3 gold Delta tables with data-quality checks · found late deliveries average a 2.57 review score vs 4.29 on time.",
    image: {
      // src: "/projects/olist-lakehouse.webp",
      src: "/projects/olist_lakehouse_pipeline.png",
      alt: "Databricks job run of the Olist lakehouse pipeline showing successful bronze, silver and gold tasks",
      width: 1200,
      height: 750,
    },
    links: { github: "https://github.com/abdessamad-blh/olist-lakehouse-databricks" },
  },
  {
    slug: "n8n-automation",
    category: "ai",
    title: "n8n automation pipeline",
    summary:
      "Self-hosted Telegram bot that turns an audio file into ready-to-use subtitle files, with no manual steps.",
    role: "Designed, built and operate it alone, including the server.",
    stack: ["n8n", "Telegram Bot API", "Groq Whisper", "JavaScript", "Docker", "Caddy"],
    // TODO: add time saved per file if you have a real number.
    result:
      "29-node workflow: Telegram upload → Whisper transcription → SRT, transliterated and English subtitle files plus metadata, sent back in the chat · temp files cleaned up after each run.",
    image: {
      src: "/projects/n8n-automation.webp",
      alt: "n8n workflow canvas: Telegram webhook, file download, Groq Whisper transcription and subtitle file steps",
      width: 1200,
      height: 750,
    },
    links: {},
  },
  {
    slug: "saidiabay",
    category: "web",
    title: "saidiabay.ma",
    summary: "Real-estate platform for the Saidia beach resort: seasonal rentals and property sales leads.",
    role: "Built about 90% of it alone.",
    stack: ["Next.js 14", "TypeScript", "GraphQL", "PostgreSQL", "Prisma"],
    result: "Rental calendar with seasonal pricing and a lead CRM for property sales.",
    image: {
      src: "/projects/saidiabay.webp",
      alt: "Saidia Bay real-estate website shown on a laptop and a phone",
      width: 1200,
      height: 750,
    },
    links: { live: "https://saidiabay.ma" },
  },
  {
    slug: "evomarket",
    category: "web",
    title: "evomarket.ma",
    summary: "Website of EvoMarket, the digital agency where I work, in French, English and Arabic.",
    role: "Built and optimised it: performance, technical SEO and analytics.",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "next-intl", "Search Console", "Google Analytics"],
    // TODO: add the mobile PageSpeed score.
    result: "PageSpeed (desktop): 98 performance, 92 SEO, 96 accessibility · LCP 0.9 s, CLS 0.",
    image: {
      // src: "/projects/evomarket.webp",
      src: "/projects/evomarket-screenshot.png",
      alt: "EvoMarket logo on a dark blue background",
      width: 1200,
      height: 750,
    },
    links: {
      live: "https://evomarket.ma",
      github: "https://github.com/abdessamad-blh/EvoMarket-app",
    },
  },
  {
    slug: "umami-analytics",
    category: "infra",
    title: "Self-hosted Umami analytics",
    summary:
      "Privacy-friendly web analytics hosted on my own VPS at analytics.evomarket.ma, tracking evomarket.ma without third-party trackers.",
    role: "Deployed and operate it myself on the same VPS as electrosky.ma and my n8n pipelines, and wired it into the evomarket.ma Next.js app.",
    stack: ["Umami", "Docker Compose", "Caddy", "Linux VPS", "Next.js"],
    result:
      "Runs as a Docker service behind a single shared Caddy reverse proxy, with no app port exposed: only 80/443 are public · client-side route tracking counts every page view in the Next.js app · visitor data stays on my server.",
    image: {
      // src: "/projects/umami-analytics.webp",
      src: "/projects/umami-evomarket.png",
      alt: "Cover for the self-hosted Umami analytics project at analytics.evomarket.ma",
      width: 1200,
      height: 750,
    },
    links: { live: "https://evomarket.ma" },
  },
];
