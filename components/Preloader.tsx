"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import LogoMark from "@/components/LogoMark";

/*
 * First-visit preloader: wordmark rises out of a mask, then the curtain
 * lifts. Runs once per browser session (sessionStorage) and never under
 * prefers-reduced-motion. Total on-screen time ~1.1s — a beat, not a wait.
 */

export default function Preloader() {
  const [show, setShow] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    if (sessionStorage.getItem("preloaded")) return;
    sessionStorage.setItem("preloaded", "1");
    setShow(true);
    const t = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(t);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-dark-bg"
        >
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.1 }}
              className="flex items-center gap-3 sm:gap-4"
            >
              <LogoMark size={44} className="sm:h-14 sm:w-14" />
              <p className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                {siteConfig.name}
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
