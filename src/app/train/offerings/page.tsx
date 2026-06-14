import { Hero } from "@/components/site/hero";
import { ClassRow } from "@/components/site/class-row";
import { CtaBlock } from "@/components/site/cta-block";
import { SectionLabel } from "@/components/site/section-label";
import { Reveal } from "@/components/motion/reveal";
import { trainOfferings as t } from "@/lib/content";

function GroupHeader({ label, count }: { label: string; count: number }) {
  return (
    <div className="flex items-center justify-between border-y border-hairline px-8 py-6 md:px-12">
      <SectionLabel>{label}</SectionLabel>
      <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
        {String(count).padStart(2, "0")}
      </span>
    </div>
  );
}

export default function OfferingsPage() {
  return (
    <main>
      <Hero
        kicker={t.kicker}
        coords={t.coords}
        variant="slim"
        grain={false}
        headline={
          <>
            {t.headlineLead}{" "}
            <em className="italic text-gold">{t.headlineAccent}</em>
          </>
        }
      />

      <section className="mx-auto max-w-3xl px-8 py-20 text-center md:px-12">
        <Reveal
          as="p"
          className="font-serif text-[clamp(1.4rem,3vw,2rem)] font-light leading-[1.45] text-bone"
        >
          {t.intro}
        </Reveal>
      </section>

      <GroupHeader label="Programs" count={t.programs.length} />
      {t.programs.map((item, i) => (
        <ClassRow key={item.index} item={item} flip={i % 2 === 1} />
      ))}

      <GroupHeader label="Others" count={t.others.length} />
      {t.others.map((item, i) => (
        <ClassRow key={item.index} item={item} flip={i % 2 === 1} />
      ))}

      <CtaBlock
        label={t.cta.label}
        headline={t.cta.headline}
        primary={t.cta.primary}
        ghost={t.cta.ghost}
      />
    </main>
  );
}
