"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "./motion-config";

/** Shared Lenis instance so other components (nav, transitions) can scrollTo. */
let lenisInstance: Lenis | null = null;
export const getLenis = () => lenisInstance;

/** Recompute Lenis scroll limits + ScrollTrigger positions (after reflow). */
export function refreshScroll() {
  lenisInstance?.resize();
  ScrollTrigger.refresh();
}

/**
 * Global smooth-scroll provider. Creates one Lenis instance driven by GSAP's
 * ticker and kept in sync with ScrollTrigger. Disabled entirely when the user
 * prefers reduced motion (native scroll takes over).
 *
 * Critically, it re-measures after async reflows — font swaps (next/font),
 * window load, and image loads make the page taller, and a stale Lenis `limit`
 * is what otherwise traps scrolling partway down the page.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    // guard against any leftover instance (e.g. dev fast-refresh / strict mode)
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisInstance = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // re-measure after the things that change document height asynchronously
    const refresh = () => refreshScroll();
    const raf = requestAnimationFrame(refresh);
    const t = setTimeout(refresh, 600);
    window.addEventListener("load", refresh);
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return <>{children}</>;
}
