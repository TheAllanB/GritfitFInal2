import { cn } from "@/lib/utils";

/**
 * Styled stand-in for production imagery (carried over from the original site's
 * `[Image Placeholder]` slots). Reserves the correct space and labels what goes
 * there, in the luxury system — swap for <img>/<video> when assets land.
 */
export function ImagePlaceholder({
  label = "Image",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group/img relative overflow-hidden border border-hairline bg-[linear-gradient(135deg,#0a1411_0%,#102420_100%)]",
        className,
      )}
    >
      {/* faint grid texture */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* gold corner ticks */}
      <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-gold/50" />
      <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-gold/50" />
      <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-gold/50" />
      <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-gold/50" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-emerald-light/70">
          [ IMG ]
        </span>
        <span className="px-4 text-center font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
          {label}
        </span>
      </div>
    </div>
  );
}
