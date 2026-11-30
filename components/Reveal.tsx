"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  /** For content already on screen when the page opens (page headers): render
   *  it visible straight away with a CSS slide, without waiting for scripts. */
  above?: boolean;
};

/** Fade-and-rise on scroll into view. Collapses to a plain fade when the user
 *  prefers reduced motion. */
export function Reveal({
  children,
  delay = 0,
  y = 20,
  above = false,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion();
  if (above) {
    return (
      <div className={`rise ${rest.className ?? ""}`}>
        {children as React.ReactNode}
      </div>
    );
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay: reduce ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
