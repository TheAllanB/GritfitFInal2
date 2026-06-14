"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ImagePlaceholder } from "@/components/site/image-placeholder";

/** Minimal placeholder carousel: crossfades between labelled image slots. */
export function Carousel({ slides }: { slides: string[] }) {
  const [i, setI] = useState(0);
  const go = (dir: number) =>
    setI((prev) => (prev + dir + slides.length) % slides.length);

  return (
    <div className="relative">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <ImagePlaceholder label={slides[i]} className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className="h-px w-8 transition-colors duration-300"
              style={{
                background:
                  idx === i ? "var(--color-gold)" : "var(--color-hairline)",
              }}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            aria-label="Previous"
            data-cursor="enter"
            onClick={() => go(-1)}
            className="flex h-10 w-10 items-center justify-center border border-hairline font-mono text-gold transition-colors hover:border-gold/60"
          >
            ‹
          </button>
          <button
            aria-label="Next"
            data-cursor="enter"
            onClick={() => go(1)}
            className="flex h-10 w-10 items-center justify-center border border-hairline font-mono text-gold transition-colors hover:border-gold/60"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
