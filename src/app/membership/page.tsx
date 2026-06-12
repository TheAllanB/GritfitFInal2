import { Hero } from "@/components/site/hero";
import { PricingTier } from "@/components/site/pricing-tier";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { membership } from "@/lib/content";

export default function MembershipPage() {
  return (
    <main>
      <Hero
        kicker={membership.kicker}
        coords={membership.coords}
        variant="slim"
        headline={
          <>
            {membership.headlineLead}{" "}
            <em className="italic text-gold">{membership.headlineAccent}</em>
          </>
        }
      />

      <section className="px-8 py-24 md:px-12">
        <Stagger className="group/tiers grid grid-cols-1 gap-0 md:grid-cols-3">
          {membership.tiers.map((tier) => (
            <StaggerItem key={tier.name} className="flex">
              <PricingTier tier={tier} />
            </StaggerItem>
          ))}
        </Stagger>

        <p className="mt-12 text-center font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim">
          {membership.footnote}
        </p>
      </section>
    </main>
  );
}
