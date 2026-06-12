import { Hero } from "@/components/site/hero";
import { ClassRow } from "@/components/site/class-row";
import { CtaBlock } from "@/components/site/cta-block";
import { SectionLabel } from "@/components/site/section-label";
import { peak } from "@/lib/content";

export default function PeakPage() {
  return (
    <main>
      <Hero
        kicker={peak.kicker}
        coords={peak.coords}
        variant="slim"
        grain={false}
        headline={
          <>
            {peak.headlineLead}{" "}
            <em className="italic text-gold">{peak.headlineAccent}</em>
          </>
        }
      />

      <div className="flex items-center justify-between border-y border-hairline px-8 py-6 md:px-12">
        <SectionLabel>The Classes</SectionLabel>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
          {String(peak.classes.length).padStart(2, "0")} Sessions
        </span>
      </div>

      {peak.classes.map((item, i) => (
        <ClassRow
          key={item.index}
          item={item}
          closer={peak.closers[i]}
          flip={i % 2 === 1}
        />
      ))}

      <CtaBlock
        label={peak.cta.label}
        headline={peak.cta.headline}
        primary={peak.cta.primary}
        ghost={peak.cta.ghost}
      />
    </main>
  );
}
