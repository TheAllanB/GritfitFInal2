import { StaggerItem } from "@/components/motion/reveal";
import { ImagePlaceholder } from "@/components/site/image-placeholder";
import type { Coach } from "@/lib/content";

/** Coach profile card: portrait placeholder, name/title, statement sections. */
export function CoachCard({ coach }: { coach: Coach }) {
  return (
    <StaggerItem className="h-full">
      <article className="flex h-full flex-col border border-hairline p-7 transition-colors duration-500 hover:bg-raised">
        <ImagePlaceholder
          label="Coach Photo"
          className="mb-6 aspect-[4/5] w-full"
        />
        <span className="font-num text-sm tracking-[0.1em] text-gold">
          {coach.index}
        </span>
        <h3 className="mt-2 font-serif text-2xl font-medium text-bone">
          {coach.name}
        </h3>
        <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-emerald-light">
          {coach.title}
        </p>

        <div className="mt-6">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-gold">
            Personal Statement
          </p>
          <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">
            {coach.statement}
          </p>
        </div>
        <div className="mt-5">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-gold">
            What Excites Them
          </p>
          <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">
            {coach.excites}
          </p>
        </div>
      </article>
    </StaggerItem>
  );
}
