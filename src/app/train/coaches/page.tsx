import { Hero } from "@/components/site/hero";
import { CoachCard } from "@/components/site/coach-card";
import { Stagger } from "@/components/motion/reveal";
import { coaches } from "@/lib/content";

export default function CoachesPage() {
  return (
    <main>
      <Hero
        kicker={coaches.kicker}
        coords={coaches.coords}
        variant="slim"
        grain={false}
        headline={
          <>
            {coaches.headlineLead}{" "}
            <em className="italic text-gold">{coaches.headlineAccent}</em>
          </>
        }
        essence={coaches.intro}
      />

      <section className="px-8 py-20 md:px-12">
        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {coaches.list.map((coach) => (
            <CoachCard key={coach.index} coach={coach} />
          ))}
        </Stagger>
      </section>
    </main>
  );
}
