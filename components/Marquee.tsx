"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Infinite horizontal scroller. Content is duplicated once and translated
 * -50% on loop. The whole strip skews subtly with scroll velocity, so fast
 * scrolling gives the ticker a sense of inertia. Animation and skew are
 * disabled under prefers-reduced-motion.
 */
export default function Marquee({ children, className }: MarqueeProps) {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { stiffness: 120, damping: 40 });
  const skew = useTransform(smoothVelocity, [-1800, 0, 1800], [-4, 0, 4]);

  return (
    <div
      className={`group relative overflow-hidden ${className ?? ""}`}
      aria-hidden
    >
      <motion.div
        style={reduceMotion ? undefined : { skewX: skew }}
        className="flex w-max animate-marquee gap-14 pr-14 group-hover:[animation-play-state:paused]"
      >
        {children}
        {children}
      </motion.div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface to-transparent" />
    </div>
  );
}
