"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/**
 * Wraps the recovery methods and scrubs a faint temperature wash over the page
 * as you scroll: warm amber at the sauna, cold cyan at the plunge, neutral at
 * the massage. Stays a whisper (~6% alpha) so the page reads near-black.
 */
export function RecoveryAtmosphere({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const background = useTransform(
    scrollYProgress,
    [0, 0.4, 0.75, 1],
    [
      "radial-gradient(120% 80% at 80% 10%, rgba(201,120,60,0.10), transparent 60%)",
      "radial-gradient(120% 80% at 80% 30%, rgba(201,120,60,0.10), transparent 60%)",
      "radial-gradient(120% 80% at 20% 70%, rgba(70,150,200,0.12), transparent 60%)",
      "radial-gradient(120% 80% at 50% 90%, rgba(70,150,200,0.04), transparent 60%)",
    ],
  );

  return (
    <div ref={ref} className="relative">
      <motion.div
        aria-hidden
        style={{ background }}
        className="pointer-events-none fixed inset-0 z-0"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
