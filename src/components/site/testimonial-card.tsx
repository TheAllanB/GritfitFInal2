import { StaggerItem } from "@/components/motion/reveal";
import type { Testimonial } from "@/lib/content";

/** Quote card for a client testimonial. */
export function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <StaggerItem className="h-full">
      <figure className="flex h-full flex-col border border-hairline p-8 transition-colors duration-500 hover:bg-raised">
        <span
          aria-hidden
          className="font-serif text-6xl leading-none text-gold/40"
        >
          &ldquo;
        </span>
        <blockquote className="mt-2 flex-1 font-serif text-lg font-light italic leading-relaxed text-bone">
          {item.quote}
        </blockquote>
        <figcaption className="mt-6 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-emerald-light">
          {item.name}
        </figcaption>
      </figure>
    </StaggerItem>
  );
}
