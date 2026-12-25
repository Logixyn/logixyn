"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger offset in seconds, for sequenced siblings. */
  delay?: number;
  className?: string;
  id?: string;
};

/**
 * Shared scroll-reveal wrapper: fade + slide-up when the
 * element enters the viewport, once. Respects prefers-reduced-motion.
 * The server cannot know that preference and renders the hidden start state,
 * so CSS shows the content at once for those visitors.
 */
export default function Reveal({ children, delay = 0, className, id }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      id={id}
      className={`${className ?? ""} motion-reduce:transform-none! motion-reduce:opacity-100!`}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
