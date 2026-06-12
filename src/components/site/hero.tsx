import Link from "next/link";
import { Reveal, FadeUp } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { GrainHero } from "@/components/webgl/grain-hero";
import { SectionLabel } from "@/components/site/section-label";
import type { Cta } from "@/lib/content";
import { cn } from "@/lib/utils";

type HeroProps = {
  kicker: string;
  coords?: string;
  headline: React.ReactNode;
  essence?: string;
  ctaPrimary?: Cta;
  ctaGhost?: Cta;
  scrollCue?: string;
  /** "full" = full-viewport flagship hero, "slim" = shorter page header */
  variant?: "full" | "slim";
  grain?: boolean;
};

/** Vertical brutalist grid rules behind the hero content. */
function GridRules() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {[25, 50, 75].map((x) => (
        <span
          key={x}
          className="absolute top-0 bottom-0 w-px bg-white/[0.04]"
          style={{ left: `${x}%` }}
        />
      ))}
    </div>
  );
}

export function Hero({
  kicker,
  coords,
  headline,
  essence,
  ctaPrimary,
  ctaGhost,
  scrollCue,
  variant = "full",
  grain = true,
}: HeroProps) {
  return (
    <section
      className={cn(
        "relative flex flex-col overflow-hidden px-8 md:px-12",
        variant === "full"
          ? "min-h-screen justify-end pb-16 pt-32"
          : "min-h-[68vh] justify-end pb-14 pt-40",
      )}
    >
      {grain && <GrainHero />}
      <GridRules />

      {/* top row: kicker + coordinates */}
      <div className="relative z-10 flex items-center justify-between">
        <SectionLabel>{kicker}</SectionLabel>
        {coords && (
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-gold/90">
            {coords}
          </span>
        )}
      </div>

      {/* headline */}
      <div className="relative z-10 mt-auto pt-16">
        <Reveal
          as="h1"
          className={cn(
            "font-serif font-medium leading-[0.9] tracking-[-0.02em] text-bone",
            variant === "full"
              ? "text-[clamp(3rem,9vw,8.5rem)]"
              : "text-[clamp(2.5rem,6vw,5.5rem)]",
          )}
        >
          {headline}
        </Reveal>

        {(essence || ctaPrimary) && (
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            {essence && (
              <FadeUp delay={0.2}>
                <p className="max-w-sm font-mono text-[0.7rem] uppercase leading-[2.2] tracking-[0.18em] text-muted">
                  {essence}
                </p>
              </FadeUp>
            )}
            {(ctaPrimary || ctaGhost) && (
              <FadeUp delay={0.32}>
                <div className="flex flex-wrap gap-3">
                  {ctaPrimary && (
                    <Magnetic>
                      <Link
                        href={ctaPrimary.href}
                        data-cursor="enter"
                        className="inline-block rounded-full bg-gold px-6 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-transform"
                      >
                        {ctaPrimary.label}
                      </Link>
                    </Magnetic>
                  )}
                  {ctaGhost && (
                    <Magnetic>
                      <Link
                        href={ctaGhost.href}
                        data-cursor="enter"
                        className="inline-block rounded-full border border-emerald-light/35 px-6 py-3.5 font-sans text-xs uppercase tracking-[0.14em] text-emerald-light transition-colors hover:border-emerald-light/70"
                      >
                        {ctaGhost.label}
                      </Link>
                    </Magnetic>
                  )}
                </div>
              </FadeUp>
            )}
          </div>
        )}
      </div>

      {scrollCue && (
        <span className="relative z-10 mt-12 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-dim">
          {scrollCue}
        </span>
      )}
    </section>
  );
}
