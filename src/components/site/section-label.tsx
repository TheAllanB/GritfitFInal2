import { cn } from "@/lib/utils";

/** Mono technical label rendered as `[ label ]`, e.g. [ The Ethos ]. */
export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-mono text-[0.65rem] uppercase tracking-[0.28em] text-emerald-light",
        className,
      )}
    >
      [ {children} ]
    </span>
  );
}
