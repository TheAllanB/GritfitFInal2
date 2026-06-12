import { Hero } from "@/components/site/hero";
import { RecoveryAtmosphere } from "@/components/site/recovery-atmosphere";
import { RecoveryMethod } from "@/components/site/recovery-method";
import { CtaBlock } from "@/components/site/cta-block";
import { SectionLabel } from "@/components/site/section-label";
import { Reveal } from "@/components/motion/reveal";
import { er } from "@/lib/content";

export default function EssentialRecoveryPage() {
  return (
    <main>
      <Hero
        kicker={er.kicker}
        coords={er.coords}
        headline={
          <>
            {er.headlineLead}{" "}
            <em className="italic text-gold">{er.headlineAccent}</em>
          </>
        }
        scrollCue="↓ Contrast Therapy"
      />

      {/* contrast intro */}
      <section className="px-8 py-32 md:px-12">
        <SectionLabel>Contrast Therapy</SectionLabel>
        <Reveal
          as="p"
          splitBy="lines"
          className="mt-8 max-w-4xl font-serif text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-[1.3] text-bone/90"
        >
          {er.intro}
        </Reveal>
      </section>

      {/* methods with warm↔cold wash */}
      <RecoveryAtmosphere>
        {er.methods.map((m) => (
          <RecoveryMethod key={m.index} method={m} />
        ))}
      </RecoveryAtmosphere>

      <CtaBlock
        label={er.cta.label}
        headline={er.cta.headline}
        primary={er.cta.primary}
        ghost={er.cta.ghost}
      />
    </main>
  );
}
