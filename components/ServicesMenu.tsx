"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { serviceCategories } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

/*
 * Desktop mega-menu for the "Services" nav item: a categorized list on the
 * left, offerings for the hovered category revealed on the right, and a
 * static CTA panel. Opens on hover/focus, closes on pointer leave or Escape.
 */
export default function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(serviceCategories[0].id);
  const activeCategory =
    serviceCategories.find((c) => c.id === active) ?? serviceCategories[0];

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href="/services"
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        aria-expanded={open}
        className="group relative flex items-center gap-1.5 overflow-hidden text-sm font-medium leading-6"
      >
        <span className="block text-muted transition-transform duration-300 ease-out group-hover:-translate-y-full">
          Capabilities
        </span>
        <span
          aria-hidden
          className="absolute inset-0 flex items-center gap-1.5 translate-y-full text-accent transition-transform duration-300 ease-out group-hover:translate-y-0"
        >
          Capabilities
        </span>
        <ChevronRight
          size={13}
          aria-hidden
          className={`shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-90 text-accent" : ""}`}
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="absolute left-1/2 top-full z-50 mt-4 w-[640px] -translate-x-1/3 overflow-hidden rounded-card border border-line bg-surface-muted shadow-[0_32px_80px_rgba(0,0,0,0.55)]"
          >
            <div className="grid grid-cols-[1fr_1.1fr]">
              {/* Category list */}
              <ul className="border-r border-line p-3">
                {serviceCategories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/services#${cat.id}`}
                      onMouseEnter={() => setActive(cat.id)}
                      className={`flex items-center justify-between gap-3 rounded-card px-4 py-3 text-sm font-medium transition-colors ${
                        active === cat.id
                          ? "bg-surface text-ink"
                          : "text-muted hover:bg-surface hover:text-ink"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <cat.icon
                          size={16}
                          strokeWidth={1.75}
                          className={active === cat.id ? "text-accent" : "text-muted"}
                          aria-hidden
                        />
                        {cat.title}
                      </span>
                      <ChevronRight
                        size={14}
                        aria-hidden
                        className={active === cat.id ? "text-accent" : "text-muted/50"}
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Active category preview */}
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                  {activeCategory.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {activeCategory.card}
                </p>
                <ul className="mt-4 space-y-2">
                  {activeCategory.offerings.slice(0, 4).map((o) => (
                    <li key={o.name} className="text-sm text-ink">
                      <span className="mr-2 text-accent">·</span>
                      {o.name}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services#${activeCategory.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  View all {activeCategory.title.toLowerCase()}
                  <ArrowRight size={14} aria-hidden />
                </Link>
              </div>
            </div>

            {/* CTA strip */}
            <div className="flex items-center justify-between gap-4 border-t border-line bg-band-bg px-6 py-5">
              <div>
                <p className="font-heading text-sm font-semibold">
                  Not sure which service fits?
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  30 minutes, one repetitive task, no obligation.
                </p>
              </div>
              <Link
                href={siteConfig.auditHref}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-pill bg-accent px-5 py-2.5 text-xs font-semibold text-surface transition-colors hover:bg-accent-strong"
              >
                {siteConfig.auditCtaLabel}
                <ArrowRight size={13} aria-hidden />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
