"use client";

import React from "react";
import { m } from "motion/react";

export const ARTISAN_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.08,
} as const;

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export function FadeUp({
  children,
  delay = 0,
  duration = 0.58,
  y = 22,
  className,
}: FadeUpProps) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: ARTISAN_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}
