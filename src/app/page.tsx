import { Hero } from "@/components/site/hero";
import { DivisionCard } from "@/components/site/division-card";
import { StatBar } from "@/components/site/stat-bar";
import { SectionLabel } from "@/components/site/section-label";
import { Reveal, FadeUp, Stagger, StaggerItem } from "@/components/motion/reveal";
import { home } from "@/lib/content";

export default function Home() {
  return (
    <main>
      <Hero
        kicker={home.kicker}
        coords={home.coords}
        headline={
          <>
            {home.headlineLead}{" "}
            <em className="italic text-gold">{home.headlineAccent}</em>
          </>
        }
        essence={home.essence}
        ctaPrimary={home.ctaPrimary}
        ctaGhost={home.ctaGhost}
        scrollCue="↓ Scroll — 01 / 04"
      />

      {/* divisions */}
      <section className="px-8 pb-px md:px-12">
        <div className="flex items-end justify-between border-b border-hairline pb-6 pt-20">
          <SectionLabel>The Divisions</SectionLabel>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
            03 — Pillars
          </span>
        </div>
        <Stagger className="grid grid-cols-1 border-r border-hairline md:grid-cols-3">
          {home.divisions.map((d) => (
            <StaggerItem key={d.index} className="border-b border-hairline">
              <DivisionCard division={d} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ethos */}
      <section className="px-8 py-32 text-center md:px-12">
        <FadeUp>
          <SectionLabel>{home.ethos.label}</SectionLabel>
        </FadeUp>
        <Reveal
          as="h2"
          splitBy="words"
          className="mx-auto mt-8 max-w-4xl font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.08] text-bone"
        >
          {home.ethos.line.replace(/\.$/, "")}
          <span className="text-gold">.</span>
        </Reveal>
        <FadeUp delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-muted">
            {home.ethos.paragraph}
          </p>
        </FadeUp>
      </section>

      {/* stats */}
      <section className="px-8 pb-32 md:px-12">
        <StatBar stats={home.stats} />
      </section>
    </main>
  );
}
