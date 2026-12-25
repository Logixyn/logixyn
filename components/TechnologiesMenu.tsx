"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { techCategories } from "@/lib/technologies";
import { siteConfig } from "@/lib/site-config";

/*
 * Desktop mega-menu for the "Technologies" nav item: a two-column list of
 * every stack category, plus a static promo panel. Opens on hover/focus,
 * mirrors ServicesMenu's structure and interaction model.
 */
export default function TechnologiesMenu() {
  const [open, setOpen] = useState(false);
  const mid = Math.ceil(techCategories.length / 2);
  const colA = techCategories.slice(0, mid);
  const colB = techCategories.slice(mid);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href="/technologies"
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        aria-expanded={open}
        className="group relative flex items-center gap-1.5 overflow-hidden text-sm font-medium leading-6"
      >
        <span className="block text-muted transition-transform duration-300 ease-out group-hover:-translate-y-full">
          Technologies
        </span>
        <span
          aria-hidden
          className="absolute inset-0 flex items-center gap-1.5 translate-y-full text-accent transition-transform duration-300 ease-out group-hover:translate-y-0"
        >
          Technologies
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
            className="absolute left-1/2 top-full z-50 mt-4 w-[640px] -translate-x-1/2 overflow-hidden rounded-card border border-line bg-surface-muted shadow-[0_32px_80px_rgba(0,0,0,0.55)]"
          >
            <div className="grid grid-cols-[1fr_1fr_1.1fr]">
              {/* Column A */}
              <ul className="border-r border-line p-3">
                {colA.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/technologies#${cat.id}`}
                      className="block rounded-card px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Column B */}
              <ul className="border-r border-line p-3">
                {colB.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/technologies#${cat.id}`}
                      className="block rounded-card px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Promo panel */}
              <div className="flex flex-col justify-between bg-band-bg p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Full stack
                  </p>
                  <p className="mt-2 font-heading text-base font-semibold leading-snug">
                    The right tool, every time.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    We pick technology to fit the project, not the other way
                    around — from frontend to AI infrastructure.
                  </p>
                </div>
                <a
                  href={siteConfig.bookCallUrl}
                  className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-pill bg-accent px-5 py-2.5 text-xs font-semibold text-surface transition-colors hover:bg-accent-strong"
                >
                  Let&apos;s talk
                  <ArrowRight size={13} aria-hidden />
                </a>
              </div>
            </div>

            <div className="border-t border-line px-6 py-4 text-center">
              <Link
                href="/technologies"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                View the full stack
                <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
