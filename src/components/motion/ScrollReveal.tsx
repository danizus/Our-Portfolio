"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  scale?: number;
  delay?: number;
  duration?: number;
  amount?: number;
  as?: "div" | "span";
}

export function ScrollReveal({
  children,
  className,
  y = 20,
  scale,
  delay = 0,
  duration = 0.68,
  amount = 0.25,
  as = "div",
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const initialState = prefersReducedMotion
    ? false
    : scale !== undefined
      ? { opacity: 0, y, scale }
      : { opacity: 0, y };
  const targetState =
    scale !== undefined ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0 };

  const Component = as === "span" ? motion.span : motion.div;

  return (
    <Component
      initial={initialState}
      whileInView={targetState}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
