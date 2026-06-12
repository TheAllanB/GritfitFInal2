"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { isTouchDevice, prefersReducedMotion } from "@/components/providers/motion-config";
import { ImagePlaceholder } from "@/components/site/image-placeholder";
import type { ClassItem } from "@/lib/content";

function Panel({ item, total }: { item: ClassItem; total: number }) {
  const inner = (
    <div className="flex h-full w-full flex-col justify-between border-l border-hairline p-10 transition-colors duration-500 group-hover:bg-raised">
      <div className="flex items-start justify-between">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-gold">
          [ {item.index} — {String(total).padStart(2, "0")} ]
        </span>
        <span className="font-num text-7xl leading-none text-white/[0.06]">
          {item.index}
        </span>
      </div>
      <ImagePlaceholder label={item.name} className="my-6 aspect-[5/3] w-full" />
      <div>
        <h3 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.95] text-bone">
          {item.name}
        </h3>
        <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-emerald-light">
          {item.sub}
        </p>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
          {item.blurb}
        </p>
        {item.href && (
          <span className="mt-8 inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-gold transition-transform duration-500 group-hover:translate-x-1">
            Enter →
          </span>
        )}
      </div>
    </div>
  );

  const className =
    "group h-[60vh] w-[82vw] shrink-0 md:h-[64vh] md:w-[44vw] [.is-static_&]:h-auto [.is-static_&]:w-full";

  return item.href ? (
    <Link href={item.href} data-cursor="enter" className={className}>
      {inner}
    </Link>
  ) : (
    <div className={className}>{inner}</div>
  );
}

/**
 * Pinned horizontal-scroll gallery: a row of class panels translates sideways
 * as the user scrolls down. Falls back to a normal vertical stack on touch
 * devices or under reduced motion.
 */
export function HorizontalGallery({ items }: { items: ClassItem[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isStatic, setIsStatic] = useState(false);

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) {
      setIsStatic(true);
      return;
    }
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const distance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [items]);

  return (
    <div ref={sectionRef} className={isStatic ? "is-static" : "overflow-hidden"}>
      <div
        ref={trackRef}
        className={
          isStatic
            ? "flex flex-col"
            : "flex h-screen items-center gap-0 pl-8 will-change-transform md:pl-12"
        }
      >
        {items.map((item) => (
          <Panel key={item.index} item={item} total={items.length} />
        ))}
      </div>
    </div>
  );
}
