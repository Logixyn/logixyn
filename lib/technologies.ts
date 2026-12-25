/*
 * Technology options — single source for /technologies. A list of tools to
 * choose from per project, not a claim that every project uses them.
 */

export type TechGroup = { label: string; items: string[] };
export type TechCategory = { id: string; name: string; blurb: string; groups: TechGroup[] };

export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    name: "Frontend & Web",
    blurb: "Interfaces that are fast, accessible, and pleasant to maintain.",
    groups: [
      { label: "Frameworks", items: ["React", "Next.js", "Vue.js", "Nuxt", "Svelte", "Angular"] },
      { label: "Styling", items: ["Tailwind CSS", "CSS3", "Sass", "Styled Components"] },
      { label: "State & Data", items: ["Redux", "Zustand", "React Query", "Apollo Client"] },
      { label: "Motion", items: ["Framer Motion", "GSAP", "Three.js", "Lottie"] },
    ],
  },
  {
    id: "mobile",
    name: "Mobile",
    blurb: "Native quality, chosen per project — not per habit.",
    groups: [
      { label: "Cross-Platform", items: ["React Native", "Expo", "Flutter"] },
      { label: "Native", items: ["Swift (iOS)", "Kotlin (Android)"] },
      { label: "Tooling", items: ["Firebase", "RevenueCat", "Fastlane", "App Store Connect", "Google Play Console"] },
    ],
  },
  {
    id: "backend",
    name: "Backend & APIs",
    blurb: "The reliable core your product stands on.",
    groups: [
      { label: "Languages", items: ["Node.js", "TypeScript", "Python", "Go"] },
      { label: "Frameworks", items: ["Express", "Fastify", "NestJS", "FastAPI", "Django"] },
      { label: "Protocols", items: ["REST", "GraphQL", "WebSockets", "gRPC"] },
    ],
  },
  {
    id: "data",
    name: "Databases & Data",
    blurb: "Data foundations built for the scale you're heading toward.",
    groups: [
      { label: "Relational", items: ["PostgreSQL", "MySQL", "SQLite"] },
      { label: "NoSQL & Cache", items: ["MongoDB", "Redis", "DynamoDB"] },
      { label: "ORMs", items: ["Prisma", "Drizzle", "SQLAlchemy"] },
      { label: "Platforms", items: ["Supabase", "Firebase", "Snowflake", "BigQuery"] },
    ],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    blurb: "Frontier models and the infrastructure to run them reliably.",
    groups: [
      { label: "LLMs", items: ["Anthropic Claude", "OpenAI GPT", "Google Gemini", "Meta Llama", "Hugging Face"] },
      { label: "Frameworks", items: ["LangChain", "LlamaIndex", "CrewAI", "AutoGen"] },
      { label: "ML & Data Science", items: ["PyTorch", "TensorFlow", "Scikit-learn", "Pandas", "NumPy"] },
      { label: "AI Infrastructure", items: ["Pinecone", "Weaviate", "Chroma", "RAG pipelines", "Fine-tuning"] },
      { label: "Voice & Conversational", items: ["Retell AI", "Telnyx", "Twilio", "ElevenLabs"] },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & Infrastructure",
    blurb: "Boring, reliable infrastructure — the highest compliment there is.",
    groups: [
      { label: "Platforms", items: ["AWS", "Google Cloud", "Azure", "Vercel", "Netlify", "DigitalOcean"] },
      { label: "Containers", items: ["Docker", "Kubernetes"] },
      { label: "CI/CD & IaC", items: ["GitHub Actions", "GitLab CI", "Terraform", "Ansible"] },
      { label: "Monitoring", items: ["Datadog", "Sentry", "LogRocket", "New Relic"] },
    ],
  },
  {
    id: "automation",
    name: "Automation & Integration",
    blurb: "The connective tissue between the tools you already own.",
    groups: [
      { label: "Workflow", items: ["n8n", "Zapier", "Make"] },
      { label: "RPA & Internal Tools", items: ["UiPath", "Power Automate", "Retool", "Appsmith"] },
      { label: "Messaging", items: ["Twilio", "SendGrid", "Postmark", "Slack API"] },
    ],
  },
  {
    id: "cms",
    name: "CMS & E-Commerce",
    blurb: "Content and commerce your team can own without a ticket queue.",
    groups: [
      { label: "CMS", items: ["Sanity", "Contentful", "Strapi", "WordPress", "Ghost"] },
      { label: "Commerce", items: ["Shopify", "WooCommerce", "Stripe", "Square"] },
    ],
  },
  {
    id: "quality",
    name: "Design, Testing & QA",
    blurb: "How the quality bar stays where we set it.",
    groups: [
      { label: "Design", items: ["Figma", "Framer", "Storybook"] },
      { label: "Testing", items: ["Playwright", "Jest", "Vitest", "Cypress", "React Testing Library"] },
      { label: "Code Quality", items: ["ESLint", "Prettier", "SonarQube", "Lighthouse"] },
    ],
  },
  {
    id: "security",
    name: "Security & Compliance",
    blurb: "Access and data-handling options to plan early. Compliance needs are confirmed per project.",
    groups: [
      { label: "Auth", items: ["Auth0", "Clerk", "Supabase Auth", "OAuth 2.0 / OIDC"] },
      { label: "Compliance", items: ["HIPAA-aware", "FERPA-aware", "SOC 2 readiness"] },
      { label: "Data Security", items: ["Encryption at rest & in transit", "Role-based access control", "Audit logging"] },
    ],
  },
];

/** Flat highlight list for the homepage marquee. */
export const techMarquee = [
  "Next.js",
  "React",
  "TypeScript",
  "React Native",
  "Python",
  "PostgreSQL",
  "Supabase",
  "AWS",
  "Claude",
  "OpenAI",
  "LangChain",
  "n8n",
  "Docker",
  "Vercel",
];
