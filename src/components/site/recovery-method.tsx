import { Reveal, FadeUp } from "@/components/motion/reveal";
import { ImagePlaceholder } from "@/components/site/image-placeholder";
import { cn } from "@/lib/utils";
import type { RecoveryMethod as RM } from "@/lib/content";

const tempAccent: Record<RM["temp"], string> = {
  warm: "text-[#d9954f]",
  cold: "text-[#6fb6d6]",
  neutral: "text-emerald-light",
};

/** Full-bleed alternating recovery method section. */
export function RecoveryMethod({ method }: { method: RM }) {
  const flip = method.temp === "cold";
  return (
    <section className="grid min-h-[80vh] grid-cols-1 items-center gap-10 border-b border-hairline px-8 py-24 md:grid-cols-12 md:px-12">
      <div
        className={cn(
          "md:col-span-7",
          flip ? "md:order-2 md:col-start-6" : "md:order-1",
        )}
      >
        <div className="flex items-center gap-4">
          <span className="font-num text-sm tracking-[0.1em] text-gold">
            {method.index}
          </span>
          <span
            className={cn(
              "border px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.18em]",
              "border-current",
              tempAccent[method.temp],
            )}
          >
            {method.dosage}
          </span>
        </div>
        <Reveal
          as="h3"
          className="mt-5 font-serif text-[clamp(2.8rem,7vw,6rem)] font-medium leading-[0.92] text-bone"
        >
          {method.name}
        </Reveal>
        <FadeUp delay={0.1}>
          <p
            className={cn(
              "mt-5 font-serif text-2xl italic",
              tempAccent[method.temp],
            )}
          >
            {method.closer}
          </p>
        </FadeUp>
      </div>

      <div className={cn("md:col-span-5", flip ? "md:order-1" : "md:order-2")}>
        <FadeUp>
          <ImagePlaceholder
            label={method.name}
            className="mb-7 aspect-[4/3] w-full"
          />
          <p className="max-w-md text-base leading-relaxed text-muted">
            {method.blurb}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
