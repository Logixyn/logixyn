import Link from "next/link";
import Marquee from "@/components/Marquee";
import LogoMark from "@/components/LogoMark";
import { siteConfig } from "@/lib/site-config";

const serviceLinks = [
  { label: "Custom software and integration", href: "/services/software-integration" },
  { label: "Workflow automation", href: "/services/workflow-automation" },
  { label: "Voice, chat and AI agents", href: "/services/ai-agents" },
  { label: "Data and reporting", href: "/solutions/intelligence" },
  { label: "Websites", href: "/services/websites" },
  { label: "Marketing and SEO", href: "/services/marketing-seo" },
  { label: "Managed support", href: "/ai-partnership" },
  { label: "All services", href: "/services" },
];

const companyLinks = [
  { label: "Free 30-minute audit", href: "/ai-opportunity-audit" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Nonprofits", href: "/nonprofits" },
  { label: "Case Studies", href: "/portfolio" },
  { label: "Government & Teaming", href: "/government" },
  { label: "Technology partners", href: "/partners" },
  { label: "Charlotte", href: "/charlotte" },
  { label: "North Carolina", href: "/north-carolina" },
  { label: "Security", href: "/security" },
  { label: "How we use AI", href: "/how-we-run-on-ai" },
  { label: "Insights", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface-muted">
      {/* Oversized outline wordmark ticker — decorative only, hidden from search snippets */}
      <div className="border-b border-line py-8" aria-hidden data-nosnippet>
        <Marquee>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="font-heading text-6xl font-bold uppercase tracking-tight text-transparent transition-colors duration-500 hover:text-accent/25 sm:text-8xl"
              style={{ WebkitTextStroke: "1px var(--color-line)" }}
            >
              {siteConfig.name}
              <span className="text-accent/40" style={{ WebkitTextStroke: "0" }}>
                .
              </span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        {/* Brand */}
        <div>
          <p className="flex items-center gap-2.5 font-heading text-lg font-bold">
            <LogoMark size={30} />
            {siteConfig.name}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {siteConfig.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm text-accent">
            {Object.entries(siteConfig.socials).map(([name, href]) => <a key={name} className="hover:underline" href={href}>{name}</a>)}
          </div>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Services
          </h2>
          <ul className="mt-4 space-y-2">
            {serviceLinks.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  className="text-sm text-ink transition-colors hover:text-accent"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Company
          </h2>
          <ul className="mt-4 space-y-2">
            {companyLinks.map((c) => (
              <li key={c.label}>
                <Link
                  href={c.href}
                  className="text-sm text-ink transition-colors hover:text-accent"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Get in touch
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={siteConfig.contactPhoneHref}
                className="text-ink transition-colors hover:text-accent"
              >
                {siteConfig.contactPhone}
              </a>
            </li>
            <li>
              <Link
                href={siteConfig.ctaHref}
                className="inline-flex items-center gap-1.5 rounded-pill border border-line px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {siteConfig.ctaLabel}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-6">
        <p className="mx-auto max-w-6xl px-4 text-xs text-muted sm:px-6">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          <span className="mx-2">·</span>
          <Link href="/privacy" className="hover:text-accent">Privacy</Link>
          <span className="mx-2">·</span>
          <Link href="/terms" className="hover:text-accent">Terms</Link>
        </p>
      </div>
    </footer>
  );
}
