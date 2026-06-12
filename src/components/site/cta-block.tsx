import Link from "next/link";
import { Reveal, FadeUp } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { SectionLabel } from "@/components/site/section-label";
import type { Cta } from "@/lib/content";

type CtaBlockProps = {
  label?: string;
  headline: React.ReactNode;
  primary: Cta;
  ghost?: Cta;
};

/** Closing call-to-action band used at the foot of section pages. */
export function CtaBlock({ label, headline, primary, ghost }: CtaBlockProps) {
  return (
    <section className="relative border-t border-hairline px-8 py-28 text-center md:px-12">
      {label && (
        <FadeUp>
          <SectionLabel>{label}</SectionLabel>
        </FadeUp>
      )}
      <Reveal
        as="h2"
        className="mx-auto mt-6 max-w-3xl font-serif text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.02] text-bone"
      >
        {headline}
      </Reveal>
      <FadeUp delay={0.2}>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <Link
              href={primary.href}
              data-cursor="enter"
              className="inline-block rounded-full bg-gold px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink"
            >
              {primary.label}
            </Link>
          </Magnetic>
          {ghost && (
            <Magnetic>
              <Link
                href={ghost.href}
                data-cursor="enter"
                className="inline-block rounded-full border border-emerald-light/35 px-7 py-3.5 font-sans text-xs uppercase tracking-[0.14em] text-emerald-light transition-colors hover:border-emerald-light/70"
              >
                {ghost.label}
              </Link>
            </Magnetic>
          )}
        </div>
      </FadeUp>
    </section>
  );
}
