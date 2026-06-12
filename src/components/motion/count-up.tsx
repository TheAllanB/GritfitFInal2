"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/components/providers/motion-config";

type CountUpProps = {
  /** final numeric value */
  to: number;
  prefix?: string;
  suffix?: string;
  /** zero-pad to N digits, e.g. pad=2 → "06" */
  pad?: number;
  className?: string;
};

/**
 * Scrubbed numeral count-up. Animates 0 → `to` as it enters the viewport,
 * rendered in the condensed numeral face. Shows the final value immediately
 * under reduced motion.
 */
export function CountUp({ to, prefix, suffix, pad, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const format = (n: number) => {
    const v = Math.round(n);
    return pad ? String(v).padStart(pad, "0") : String(v);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.textContent = format(to);
      return;
    }

    const obj = { val: 0 };
    el.textContent = format(0);
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: to,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = format(obj.val);
        },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [to, pad]);

  return (
    <span className={`font-num tabular-nums ${className ?? ""}`}>
      {prefix}
      <span ref={ref}>{pad ? "0".padStart(pad, "0") : "0"}</span>
      {suffix}
    </span>
  );
}
