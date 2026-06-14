import { Hero } from "@/components/site/hero";
import { CtaBlock } from "@/components/site/cta-block";
import { SectionLabel } from "@/components/site/section-label";
import { FaqAccordion, FaqGroupAccordion } from "@/components/site/faq-accordion";
import { faq } from "@/lib/content";

export default function FaqPage() {
  return (
    <main>
      <Hero
        kicker={faq.kicker}
        coords={faq.coords}
        variant="slim"
        grain={false}
        headline={
          <>
            {faq.headlineLead}{" "}
            <em className="italic text-gold">{faq.headlineAccent}</em>
          </>
        }
        essence={faq.intro}
      />

      <div className="mx-auto max-w-3xl px-8 py-20 md:px-12">
        <SectionLabel>Questions &amp; Answers</SectionLabel>
        <div className="mt-8">
          <FaqAccordion items={faq.general} />
        </div>

        <div className="mt-20">
          <SectionLabel>More Resources</SectionLabel>
          <div className="mt-8 border-t border-hairline">
            {faq.groups.map((group) => (
              <FaqGroupAccordion
                key={group.title}
                title={group.title}
                questions={group.questions}
              />
            ))}
          </div>
        </div>
      </div>

      <CtaBlock
        label={faq.cta.label}
        headline={faq.cta.headline}
        primary={faq.cta.primary}
      />
    </main>
  );
}
