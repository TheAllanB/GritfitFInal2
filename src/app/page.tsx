import { Reveal } from "@/components/motion/reveal";
import { GrainHero } from "@/components/webgl/grain-hero";

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-10">
        <GrainHero />
        <div className="relative z-10">
          <p className="label">[ The Lux Club ]</p>
          <Reveal as="h1" className="mt-6 font-serif text-8xl font-medium leading-[0.9]">
            Train like it&rsquo;s <em className="italic text-gold">sacred.</em>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
