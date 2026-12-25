"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

/*
 * Custom cursor: a solid amber dot tracks the pointer 1:1 while a larger
 * ring lags behind on a spring and expands over interactive elements.
 * Rendered only on fine pointers; the native cursor stays visible so
 * nothing breaks if the layer hiccups.
 */

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, summary, label";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 350, damping: 32, mass: 0.6 });

  useEffect(() => {
    if (reduceMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setActive(!!(e.target as Element | null)?.closest?.(INTERACTIVE));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] hidden md:block">
      {/* Lagging ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{
            width: active ? 52 : 32,
            height: active ? 52 : 32,
            opacity: active ? 0.9 : 0.5,
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-pill border border-accent"
        />
      </motion.div>
      {/* Instant dot */}
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-pill bg-accent" />
      </motion.div>
    </div>
  );
}
