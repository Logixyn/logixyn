import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiVuedotjs,
  SiNuxt,
  SiSvelte,
  SiAngular,
  SiTailwindcss,
  SiRedux,
  SiGraphql,
  SiFramer,
  SiThreedotjs,
  SiExpo,
  SiFlutter,
  SiSwift,
  SiKotlin,
  SiFirebase,
  SiNodedotjs,
  SiTypescript,
  SiPython,
  SiGo,
  SiExpress,
  SiFastify,
  SiNestjs,
  SiDjango,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiSqlite,
  SiMongodb,
  SiRedis,
  SiPrisma,
  SiSupabase,
  SiGooglecloud,
  SiAnthropic,
  SiLangchain,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiHuggingface,
  SiDocker,
  SiKubernetes,
  SiVercel,
  SiNetlify,
  SiGithubactions,
  SiGitlab,
  SiTerraform,
  SiAnsible,
  SiDatadog,
  SiSentry,
  SiN8N,
  SiZapier,
  SiShopify,
  SiWoocommerce,
  SiStripe,
  SiWordpress,
  SiGhost,
  SiFigma,
  SiStorybook,
  SiJest,
  SiCypress,
  SiVitest,
  SiEslint,
  SiPrettier,
  SiAuth0,
  SiIonic,
  SiAndroid,
  SiApple,
  SiPrestashop,
  SiDrupal,
  SiPhp,
  SiOpenjdk,
  SiDotnet,
} from "react-icons/si";

/*
 * Brand-icon map for the technology showcase. Only real, verified
 * simple-icons exports go here — no guessed names. Items without a
 * confirmed logo (AWS, React Native beyond its React mark, Retell AI, etc.)
 * are simply omitted and the showcase falls back to an initials chip.
 */
export const techIcons: Record<string, IconType> = {
  // Frontend
  "React": SiReact,
  "Next.js": SiNextdotjs,
  "Vue.js": SiVuedotjs,
  "Nuxt": SiNuxt,
  "Svelte": SiSvelte,
  "Angular": SiAngular,
  "Tailwind CSS": SiTailwindcss,
  "Redux": SiRedux,
  "GraphQL": SiGraphql,
  "Framer Motion": SiFramer,
  "Three.js": SiThreedotjs,

  // Mobile
  "React Native": SiReact,
  "Expo": SiExpo,
  "Flutter": SiFlutter,
  "Swift (iOS)": SiSwift,
  "Kotlin (Android)": SiKotlin,
  "Firebase": SiFirebase,

  // Backend
  "Node.js": SiNodedotjs,
  "TypeScript": SiTypescript,
  "Python": SiPython,
  "Go": SiGo,
  "Express": SiExpress,
  "Fastify": SiFastify,
  "NestJS": SiNestjs,
  "Django": SiDjango,
  "FastAPI": SiFastapi,

  // Data
  "PostgreSQL": SiPostgresql,
  "MySQL": SiMysql,
  "SQLite": SiSqlite,
  "MongoDB": SiMongodb,
  "Redis": SiRedis,
  "Prisma": SiPrisma,
  "Supabase": SiSupabase,

  // AI
  "Anthropic Claude": SiAnthropic,
  "Claude": SiAnthropic,
  "LangChain": SiLangchain,
  "PyTorch": SiPytorch,
  "TensorFlow": SiTensorflow,
  "Scikit-learn": SiScikitlearn,
  "Pandas": SiPandas,
  "NumPy": SiNumpy,
  "Hugging Face": SiHuggingface,

  // Cloud
  "Google Cloud": SiGooglecloud,
  "Docker": SiDocker,
  "Kubernetes": SiKubernetes,
  "Vercel": SiVercel,
  "Netlify": SiNetlify,
  "GitHub Actions": SiGithubactions,
  "GitLab CI": SiGitlab,
  "Terraform": SiTerraform,
  "Ansible": SiAnsible,
  "Datadog": SiDatadog,
  "Sentry": SiSentry,

  // Automation
  "n8n": SiN8N,
  "Zapier": SiZapier,

  // CMS / Commerce
  "Shopify": SiShopify,
  "WooCommerce": SiWoocommerce,
  "Stripe": SiStripe,
  "WordPress": SiWordpress,
  "Ghost": SiGhost,

  // Quality
  "Figma": SiFigma,
  "Storybook": SiStorybook,
  "Jest": SiJest,
  "Cypress": SiCypress,
  "Vitest": SiVitest,
  "ESLint": SiEslint,
  "Prettier": SiPrettier,

  // Security
  "Auth0": SiAuth0,

  // Mobile (additional)
  "Ionic": SiIonic,
  "Android": SiAndroid,
  "iOS": SiApple,

  // E-Commerce / CMS (additional)
  "PrestaShop": SiPrestashop,
  "Drupal": SiDrupal,

  // Backend (additional)
  "PHP": SiPhp,
  "Java": SiOpenjdk,
  ".NET": SiDotnet,
};
