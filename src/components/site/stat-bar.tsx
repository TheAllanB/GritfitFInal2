import { CountUp } from "@/components/motion/count-up";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import type { Stat } from "@/lib/content";

/** Row of scrubbed count-up metrics on a hairline grid. */
export function StatBar({ stats }: { stats: Stat[] }) {
  return (
    <Stagger className="grid grid-cols-2 border-t border-l border-hairline md:grid-cols-4">
      {stats.map((s, i) => (
        <StaggerItem
          key={i}
          className="border-b border-r border-hairline px-6 py-8"
        >
          <CountUp
            to={s.to}
            prefix={s.prefix}
            suffix={s.suffix}
            pad={s.pad}
            className="text-5xl text-bone md:text-6xl"
          />
          <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
            {s.label}
          </p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
