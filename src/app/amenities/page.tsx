import { Hero } from "@/components/site/hero";
import { AmenityGrid } from "@/components/site/amenity-grid";
import { CtaBlock } from "@/components/site/cta-block";
import { SectionLabel } from "@/components/site/section-label";
import { amenities } from "@/lib/content";

export default function AmenitiesPage() {
  return (
    <main>
      <Hero
        kicker={amenities.kicker}
        coords={amenities.coords}
        variant="slim"
        headline={
          <>
            {amenities.headlineLead}{" "}
            <em className="italic text-gold">{amenities.headlineAccent}</em>
          </>
        }
        essence={amenities.intro}
      />

      <div className="flex items-center justify-between border-y border-hairline px-8 py-6 md:px-12">
        <SectionLabel>The Facilities</SectionLabel>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
          {String(amenities.items.length).padStart(2, "0")} Amenities
        </span>
      </div>

      <div className="px-8 py-16 md:px-12">
        <AmenityGrid items={amenities.items} />
      </div>

      <CtaBlock
        label={amenities.cta.label}
        headline={amenities.cta.headline}
        primary={amenities.cta.primary}
        ghost={amenities.cta.ghost}
      />
    </main>
  );
}
