import { Hero } from "@/components/site/hero";
import { HorizontalGallery } from "@/components/site/horizontal-gallery";
import { CtaBlock } from "@/components/site/cta-block";
import { SectionLabel } from "@/components/site/section-label";
import { Reveal } from "@/components/motion/reveal";
import { rush } from "@/lib/content";

export default function RushPage() {
  return (
    <main>
      <Hero
        kicker={rush.kicker}
        coords={rush.coords}
        headline={
          <>
            {rush.headlineLead}{" "}
            <em className="italic text-gold">{rush.headlineAccent}</em>
          </>
        }
        scrollCue="↓ Our Classes"
      />

      {/* philosophy */}
      <section className="px-8 py-32 md:px-12">
        <SectionLabel>The System</SectionLabel>
        <Reveal
          as="p"
          splitBy="lines"
          className="mt-8 max-w-4xl font-serif text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-[1.3] text-bone/90"
        >
          {rush.philosophy}
        </Reveal>
      </section>

      {/* horizontal class gallery */}
      <div className="border-y border-hairline">
        <div className="flex items-center justify-between px-8 py-6 md:px-12">
          <SectionLabel>The Classes</SectionLabel>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
            Scroll →
          </span>
        </div>
        <HorizontalGallery items={rush.classes} />
      </div>

      <CtaBlock
        label={rush.cta.label}
        headline={rush.cta.headline}
        primary={rush.cta.primary}
        ghost={rush.cta.ghost}
      />
    </main>
  );
}
