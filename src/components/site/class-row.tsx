"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, FadeUp } from "@/components/motion/reveal";
import { ImagePlaceholder } from "@/components/site/image-placeholder";
import type { ClassItem } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Alternating split row for a class detail. A sticky oversized index + name sit
 * on one side; the tag, blurb and closer parallax gently on the other.
 */
export function ClassRow({
  item,
  closer,
  flip = false,
}: {
  item: ClassItem;
  closer?: string;
  flip?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-start gap-10 border-b border-hairline px-8 py-20 md:grid-cols-2 md:px-12"
    >
      {/* index + name */}
      <div
        className={cn(
          "md:sticky md:top-32",
          flip ? "md:order-2 md:pl-10" : "md:order-1",
        )}
      >
        <span className="font-num text-[7rem] leading-none text-white/[0.07] md:text-[10rem]">
          {item.index}
        </span>
        <Reveal
          as="h3"
          className="mt-2 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.95] text-bone"
        >
          {item.name}
        </Reveal>
        <p className="mt-4 inline-block border border-gold/40 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-gold">
          {item.sub}
        </p>
      </div>

      {/* blurb + closer */}
      <motion.div
        style={{ y }}
        className={cn(
          "md:pt-24",
          flip ? "md:order-1" : "md:order-2",
        )}
      >
        <FadeUp>
          <ImagePlaceholder
            label={item.name}
            className="mb-7 aspect-[16/9] w-full"
          />
          {(item.paras ?? [item.blurb]).map((para, i) => (
            <p
              key={i}
              className="mt-4 max-w-md text-base leading-relaxed text-muted first:mt-0"
            >
              {para}
            </p>
          ))}
        </FadeUp>
        {closer && (
          <FadeUp delay={0.15}>
            <p className="mt-8 font-serif text-2xl italic text-emerald-light">
              {closer}
            </p>
          </FadeUp>
        )}
      </motion.div>
    </div>
  );
}
