import { Hero } from "@/components/site/hero";
import { CtaBlock } from "@/components/site/cta-block";
import { SectionLabel } from "@/components/site/section-label";
import { StepCard, CheckList } from "@/components/site/step-card";
import { Reveal, FadeUp, Stagger } from "@/components/motion/reveal";
import { firstTimers as f } from "@/lib/content";

export default function FirstTimersPage() {
  return (
    <main>
      <Hero
        kicker={f.kicker}
        coords={f.coords}
        variant="slim"
        headline={
          <>
            {f.headlineLead}{" "}
            <em className="italic text-gold">{f.headlineAccent}</em>
          </>
        }
        scrollCue="Start Here ↓"
      />

      {/* Intro */}
      <section className="mx-auto max-w-3xl px-8 py-24 md:px-12">
        {f.intro.map((p, i) =>
          i === 0 ? (
            <Reveal
              key={i}
              as="p"
              className="font-serif text-[clamp(1.4rem,3vw,2rem)] font-light leading-[1.45] text-bone"
            >
              {p}
            </Reveal>
          ) : (
            <FadeUp key={i} delay={0.1}>
              <p className="mt-8 text-lg leading-relaxed text-muted">{p}</p>
            </FadeUp>
          ),
        )}
      </section>

      {/* Before your first visit */}
      <section className="border-t border-hairline px-8 py-20 md:px-12">
        <SectionLabel>{f.before.label}</SectionLabel>
        <Stagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {f.before.cards.map((card) => (
            <StepCard key={card.index} item={card} />
          ))}
        </Stagger>
      </section>

      {/* Your first experience */}
      <section className="border-t border-hairline px-8 py-20 md:px-12">
        <SectionLabel>{f.experience.label}</SectionLabel>
        <Stagger className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {f.experience.cards.map((card) => (
            <StepCard key={card.index} item={card} />
          ))}
        </Stagger>
      </section>

      {/* Bring + etiquette */}
      <section className="grid grid-cols-1 gap-12 border-t border-hairline px-8 py-20 md:grid-cols-2 md:px-12">
        <FadeUp>
          <div>
            <SectionLabel>{f.bring.label}</SectionLabel>
            <CheckList items={f.bring.items} />
          </div>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div>
            <SectionLabel>{f.etiquette.label}</SectionLabel>
            <p className="mt-4 text-muted">{f.etiquette.intro}</p>
            <CheckList items={f.etiquette.items} />
          </div>
        </FadeUp>
      </section>

      {/* What happens next */}
      <section className="mx-auto max-w-3xl px-8 py-24 text-center md:px-12">
        <SectionLabel>{f.next.label}</SectionLabel>
        <Reveal
          as="p"
          className="mt-8 font-serif text-[clamp(1.6rem,3.5vw,2.5rem)] font-light leading-[1.35] text-bone"
        >
          {f.next.text}
        </Reveal>
      </section>

      <CtaBlock
        label={f.cta.label}
        headline={f.cta.headline}
        primary={f.cta.primary}
        ghost={f.cta.ghost}
      />
    </main>
  );
}
