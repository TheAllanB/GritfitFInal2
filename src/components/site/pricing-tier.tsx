import Link from "next/link";
import { Check } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";
import { cn } from "@/lib/utils";
import type { Tier } from "@/lib/content";

/**
 * Membership tier card. The featured tier glows gold and is tagged; hovering any
 * card within the grid dims the others (requires a `group/tiers` parent).
 */
export function PricingTier({ tier }: { tier: Tier }) {
  return (
    <div
      data-cursor="enter"
      className={cn(
        "group/card relative flex flex-col p-8 transition-all duration-500",
        "opacity-100 group-hover/tiers:opacity-40 hover:!opacity-100",
        tier.featured
          ? "border border-gold/45 bg-gold/[0.03] shadow-[inset_0_0_60px_-30px_rgba(201,168,106,0.4)]"
          : "border border-hairline",
      )}
    >
      {tier.featured && (
        <span className="absolute right-6 top-7 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-gold">
          [ Most Chosen ]
        </span>
      )}

      <h3 className="font-serif text-3xl font-medium text-bone">{tier.name}</h3>
      <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-emerald-light">
        {tier.tagline}
      </p>

      <div className="mt-7 flex items-end gap-2 border-b border-hairline pb-7">
        <span className="font-num text-6xl leading-none text-bone">
          {tier.price}
        </span>
        <span className="mb-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-dim">
          / month
        </span>
      </div>

      <ul className="mt-7 flex flex-1 flex-col gap-4">
        {tier.features.map((f, i) => (
          <li key={i} className="flex gap-3 text-sm leading-snug text-muted">
            <Check
              size={15}
              className="mt-0.5 shrink-0 text-gold"
              strokeWidth={2.5}
            />
            {f}
          </li>
        ))}
      </ul>

      <Magnetic>
        <Link
          href="/membership"
          data-cursor="enter"
          className={cn(
            "mt-9 inline-block w-full rounded-full px-6 py-3.5 text-center font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
            tier.featured
              ? "bg-gold text-ink"
              : "border border-emerald-light/35 text-emerald-light hover:border-emerald-light/70",
          )}
        >
          Enquire
        </Link>
      </Magnetic>
    </div>
  );
}
