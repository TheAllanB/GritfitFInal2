import { StaggerItem } from "@/components/motion/reveal";
import type { StepCardItem } from "@/lib/content";

/** Numbered informational card with optional paragraphs and a bullet list. */
export function StepCard({ item }: { item: StepCardItem }) {
  return (
    <StaggerItem className="h-full">
      <div className="flex h-full flex-col border border-hairline p-7 transition-colors duration-500 hover:bg-raised">
        <span className="font-num text-4xl leading-none text-white/[0.1]">
          {item.index}
        </span>
        <h3 className="mt-4 font-serif text-xl font-medium text-bone">
          {item.title}
        </h3>
        {item.paras?.map((p, i) => (
          <p key={i} className="mt-3 text-[0.88rem] leading-relaxed text-muted">
            {p}
          </p>
        ))}
        {item.list && (
          <ul className="mt-4 space-y-2">
            {item.list.map((li, i) => (
              <li
                key={i}
                className="flex gap-3 text-[0.85rem] leading-snug text-muted"
              >
                <span className="mt-[0.15rem] text-gold">—</span>
                <span>{li}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </StaggerItem>
  );
}

/** Gold-ticked checklist used for "What to bring" / "Club etiquette". */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 text-muted">
          <span aria-hidden className="mt-1 text-gold">
            ✓
          </span>
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}
