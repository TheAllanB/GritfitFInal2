import { Hero } from "@/components/site/hero";
import { ClassRow } from "@/components/site/class-row";
import { CtaBlock } from "@/components/site/cta-block";
import { SectionLabel } from "@/components/site/section-label";
import { Reveal } from "@/components/motion/reveal";
import { skilllab } from "@/lib/content";

export default function SkillLabPage() {
  return (
    <main>
      <Hero
        kicker={skilllab.kicker}
        coords={skilllab.coords}
        variant="slim"
        grain={false}
        headline={
          <>
            {skilllab.headlineLead}{" "}
            <em className="italic text-gold">{skilllab.headlineAccent}</em>
          </>
        }
      />

      <section className="mx-auto max-w-3xl px-8 py-20 text-center md:px-12">
        <Reveal
          as="p"
          className="font-serif text-[clamp(1.4rem,3vw,2rem)] font-light leading-[1.45] text-bone"
        >
          {skilllab.intro}
        </Reveal>
      </section>

      <div className="flex items-center justify-between border-y border-hairline px-8 py-6 md:px-12">
        <SectionLabel>The Classes</SectionLabel>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
          {String(skilllab.classes.length).padStart(2, "0")} Sessions
        </span>
      </div>

      {skilllab.classes.map((item, i) => (
        <ClassRow key={item.index} item={item} flip={i % 2 === 1} />
      ))}

      <CtaBlock
        label={skilllab.cta.label}
        headline={skilllab.cta.headline}
        primary={skilllab.cta.primary}
        ghost={skilllab.cta.ghost}
      />
    </main>
  );
}
