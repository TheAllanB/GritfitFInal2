import Link from "next/link";
import { ImagePlaceholder } from "@/components/site/image-placeholder";
import type { Division } from "@/lib/content";

/** Hard-edged grid cell for a club division; fills + glints gold on hover. */
export function DivisionCard({ division }: { division: Division }) {
  return (
    <Link
      href={division.href}
      data-cursor="enter"
      className="group relative flex min-h-[18rem] flex-col justify-between border-t border-l border-hairline p-7 transition-colors duration-500 hover:bg-raised"
    >
      {/* gold left edge draws in on hover */}
      <span className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />

      <div>
        <ImagePlaceholder
          label={division.name}
          className="mb-6 aspect-[16/10] w-full"
        />
        <span className="font-num text-sm tracking-[0.1em] text-gold">
          {division.index}
        </span>
        <h3 className="mt-4 font-serif text-3xl font-medium text-bone">
          {division.name}
        </h3>
        <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-emerald-light">
          {division.sub}
        </p>
        <p className="mt-5 max-w-xs text-[0.82rem] leading-relaxed text-muted">
          {division.blurb}
        </p>
      </div>

      <span className="mt-8 inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-gold transition-transform duration-500 group-hover:translate-x-1">
        Enter →
      </span>
    </Link>
  );
}
