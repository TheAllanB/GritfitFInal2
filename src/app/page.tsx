import { Reveal, FadeUp, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { Magnetic } from "@/components/motion/magnetic";

export default function Home() {
  return (
    <main className="px-10">
      <section className="flex min-h-screen flex-col justify-center gap-8">
        <p className="label">[ The Lux Club ]</p>
        <Reveal as="h1" className="font-serif text-7xl font-medium leading-[0.95]">
          Nothing is given. Everything is{" "}
          <em className="italic text-gold">earned.</em>
        </Reveal>
        <FadeUp delay={0.3}>
          <Magnetic>
            <button
              data-cursor="enter"
              className="rounded-full bg-gold px-6 py-3 font-sans text-xs uppercase tracking-[0.14em] text-ink"
            >
              Request Membership
            </button>
          </Magnetic>
        </FadeUp>
      </section>

      <section className="flex min-h-screen flex-col justify-center gap-12">
        <Stagger className="grid grid-cols-4 gap-6">
          {["24", "06", "1:3", "150"].map((n, i) => (
            <StaggerItem key={i} className="border-t border-hairline pt-5">
              <CountUp
                to={parseInt(n) || 0}
                pad={n === "06" ? 2 : undefined}
                className="text-6xl text-bone"
              />
              <p className="label mt-3">Metric {i + 1}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </main>
  );
}
