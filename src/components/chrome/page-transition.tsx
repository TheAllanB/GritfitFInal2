"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/providers/motion-config";
import { getLenis, refreshScroll } from "@/components/providers/smooth-scroll";

const LUX = [0.16, 1, 0.3, 1] as const;

/**
 * Cinematic route transition. The outgoing page rises and fades while a
 * near-black panel with a gold top edge wipes up over it, then the incoming
 * page is revealed and content rises in. Resets scroll to the top on change.
 * Under reduced motion, swaps instantly.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  // reset scroll on every route change, then re-measure once the new page
  // (and its transition) has settled so Lenis limits + triggers are correct
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const t = setTimeout(refreshScroll, 700);
    return () => clearTimeout(t);
  }, [pathname]);

  if (reduced) return <>{children}</>;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={pathname} className="relative">
        {/* cover panel: sweeps up out of view to reveal the new page */}
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[200] origin-bottom border-t border-gold bg-ink"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1, originY: 0 }}
          transition={{ duration: 0.6, ease: LUX }}
        />
        {/* page content rises in */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: LUX, delay: 0.25 } }}
          exit={{ opacity: 0, y: -16, transition: { duration: 0.3, ease: LUX } }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
