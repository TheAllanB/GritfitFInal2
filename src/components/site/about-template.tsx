import { Hero } from "@/components/site/hero";
import { CtaBlock } from "@/components/site/cta-block";
import { Reveal, FadeUp } from "@/components/motion/reveal";
import type { Cta } from "@/lib/content";

type AboutLike = {
  kicker: string;
  signature: string;
  headlineLead: string;
  headlineAccent: string;
  paragraphs: string[];
  cta?: { label?: string; headline: React.ReactNode; primary: Cta; ghost?: Cta };
};

/**
 * Slim editorial template shared by the About pages, training/recovery detail
 * pages, and thin routes. Slim hero → centered prose column → optional CTA band.
 */
export function AboutTemplate({ content }: { content: AboutLike }) {
  return (
    <main>
      <Hero
        kicker={content.kicker}
        coords={content.signature}
        variant="slim"
        grain={false}
        headline={
          <>
            {content.headlineLead}{" "}
            <em className="italic text-gold">{content.headlineAccent}</em>
          </>
        }
      />

      <section className="mx-auto max-w-3xl px-8 py-24 md:px-12 md:py-32">
        {content.paragraphs.map((para, i) =>
          i === 0 ? (
            <Reveal
              key={i}
              as="p"
              className="font-serif text-[clamp(1.5rem,3vw,2.1rem)] font-light leading-[1.45] text-bone"
            >
              {para}
            </Reveal>
          ) : (
            <FadeUp key={i} delay={0.05 * i}>
              <p className="mt-8 text-lg leading-relaxed text-muted">{para}</p>
            </FadeUp>
          ),
        )}
      </section>

      {content.cta && (
        <CtaBlock
          label={content.cta.label}
          headline={content.cta.headline}
          primary={content.cta.primary}
          ghost={content.cta.ghost}
        />
      )}
    </main>
  );
}
