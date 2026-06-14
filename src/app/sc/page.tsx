import { Hero } from "@/components/site/hero";
import { Carousel } from "@/components/site/carousel";
import { CtaBlock } from "@/components/site/cta-block";
import { SectionLabel } from "@/components/site/section-label";
import { Reveal, FadeUp } from "@/components/motion/reveal";
import { sc } from "@/lib/content";

export default function StrengthClubPage() {
  return (
    <main>
      <Hero
        kicker={sc.kicker}
        coords={sc.coords}
        headline={
          <>
            {sc.headlineLead}{" "}
            <em className="italic text-gold">{sc.headlineAccent}</em>
          </>
        }
        essence={sc.signature}
        ctaPrimary={{ label: "Membership Enquiry", href: "/enquiry" }}
        ctaGhost={{ label: "About Strength Club", href: "/sc/about" }}
        scrollCue="The Facility ↓"
      />

      {/* Facility & equipment split */}
      <section className="grid grid-cols-1 items-center gap-12 border-t border-hairline px-8 py-24 md:grid-cols-2 md:px-12">
        <FadeUp>
          <Carousel slides={sc.facility.slides} />
        </FadeUp>

        <div>
          <SectionLabel>{sc.facility.label}</SectionLabel>
          <Reveal
            as="h2"
            className="mt-5 font-serif text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] text-bone"
          >
            State-of-the-art, by design.
          </Reveal>
          {sc.facility.paragraphs.map((p, i) => (
            <FadeUp key={i} delay={0.08 * i}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
                {p}
              </p>
            </FadeUp>
          ))}
        </div>
      </section>

      <CtaBlock
        label={sc.cta.label}
        headline={sc.cta.headline}
        primary={sc.cta.primary}
        ghost={sc.cta.ghost}
      />
    </main>
  );
}
