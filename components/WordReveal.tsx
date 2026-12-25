"use client";

import { motion, useReducedMotion } from "framer-motion";

type WordRevealProps = {
  text: string;
  className?: string;
  /** Words rendered in the accent color (matched case-insensitively, in order from the end). */
  accentFrom?: number;
  delay?: number;
};

/**
 * Headline animation: each word slides up from behind a mask, staggered.
 * `accentFrom` = index of the first word to tint with the accent color.
 */
export default function WordReveal({
  text,
  className,
  accentFrom,
  delay = 0,
}: WordRevealProps) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block ${
              accentFrom !== undefined && i >= accentFrom ? "text-accent" : ""
            }`}
            initial={reduceMotion ? false : { y: "110%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.65,
              delay: delay + i * 0.06,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
