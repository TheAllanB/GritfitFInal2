"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { isTouchDevice, prefersReducedMotion } from "@/components/providers/motion-config";

/**
 * Bespoke cursor: a gold ring that trails the pointer and morphs into a filled
 * gold "ENTER →" disc over elements marked `data-cursor="enter"`. Renders
 * nothing on touch devices or when reduced motion is requested (native cursor).
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return;
    setEnabled(true);
    document.documentElement.classList.add("cursor-none");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor]");
      if (target) {
        setHovering(true);
        setLabel(target.dataset.cursorLabel ?? (target.dataset.cursor === "enter" ? "ENTER →" : null));
      } else {
        setHovering(false);
        setLabel(null);
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("cursor-none");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full"
      style={{
        x: sx,
        y: sy,
        translateX: "-50%",
        translateY: "-50%",
        borderStyle: "solid",
        mixBlendMode: hovering ? "normal" : "difference",
      }}
      animate={{
        width: hovering ? 84 : 16,
        height: hovering ? 84 : 16,
        backgroundColor: hovering ? "#C9A86A" : "rgba(0,0,0,0)",
        borderColor: hovering ? "rgba(201,168,106,0)" : "#C9A86A",
        borderWidth: hovering ? 0 : 1.5,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      initial={false}
    >
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.18 }}
            className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
