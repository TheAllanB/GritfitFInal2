"use client";

import { useRef } from "react";
import { motion, useSpring } from "motion/react";
import { isTouchDevice, prefersReducedMotion } from "@/components/providers/motion-config";

type MagneticProps = {
  children: React.ReactNode;
  /** 0 = no pull, 1 = follows cursor exactly. Default 0.35. */
  strength?: number;
  className?: string;
};

/**
 * Wraps an element so it is gently pulled toward the cursor while hovered,
 * springing back to center on leave. No-op on touch / reduced-motion.
 */
export function Magnetic({ children, strength = 0.35, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.6 });
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.6 });

  const disabled = isTouchDevice() || prefersReducedMotion();

  function handleMove(e: React.MouseEvent<HTMLSpanElement>) {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x, y, display: "inline-block" }}
      className={className}
    >
      {children}
    </motion.span>
  );
}
