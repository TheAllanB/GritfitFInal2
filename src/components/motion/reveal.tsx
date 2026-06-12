"use client";

import {
  createElement,
  useEffect,
  useRef,
  type ElementType,
  type ReactNode,
} from "react";
import { motion } from "motion/react";
import { gsap, SplitText } from "@/lib/gsap";
import { prefersReducedMotion } from "@/components/providers/motion-config";

const LUX = "power3.out";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  /** split granularity for the masked reveal */
  splitBy?: "words" | "lines";
  delay?: number;
  className?: string;
};

/**
 * Masked text reveal. Splits a heading into words (or lines) and slides each
 * up from behind a clip mask as it scrolls into view. Falls back to a simple
 * fade-in when reduced motion is requested.
 */
export function Reveal({
  children,
  as = "div",
  splitBy = "words",
  delay = 0,
  className,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 1 });
      return;
    }

    let ctx: gsap.Context | undefined;
    let cancelled = false;
    let started = false;

    const run = () => {
      if (cancelled || started || !ref.current) return;
      started = true;
      ctx = gsap.context(() => {
        const split = new SplitText(el, {
          type: "lines,words",
          linesClass: "reveal-line",
        });
        gsap.set(split.lines, { overflow: "hidden" });
        gsap.set(el, { autoAlpha: 1 });
        gsap.from(splitBy === "lines" ? split.lines : split.words, {
          yPercent: 115,
          duration: 0.9,
          ease: LUX,
          stagger: 0.06,
          delay,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      }, el);
    };

    // split AFTER fonts load so line boxes measure correctly (otherwise a
    // reflow can leave a clipped line permanently hidden). Safety fallback if
    // fonts.ready never resolves.
    const fallback = setTimeout(run, 800);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        clearTimeout(fallback);
        run();
      });
    }

    return () => {
      cancelled = true;
      clearTimeout(fallback);
      ctx?.revert();
    };
  }, [delay, splitBy]);

  return createElement(
    as,
    { ref, className, style: { visibility: "hidden" } },
    children,
  );
}

/* ---------------------------------------------------------------- */

const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

type FadeUpProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Standalone fade-and-rise on scroll into view. */
export function FadeUp({ children, className, delay = 0 }: FadeUpProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** seconds between each child */
  gap?: number;
};

/** Container that staggers <StaggerItem> children into view. */
export function Stagger({ children, className, gap = 0.12 }: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

/** Child of <Stagger>: rises in when the parent triggers. */
export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={fadeUpVariants}>
      {children}
    </motion.div>
  );
}
