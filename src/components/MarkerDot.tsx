import { ClauseMarker } from "@/data/clauses";
import { cn } from "@/lib/utils";

interface MarkerDotProps {
  marker: ClauseMarker;
  className?: string;
}

/** Fair: filled. Watch: outline only. Resist: outline with an inner dot (a ring). Monochrome, no colour differentiates the three. */
export function MarkerDot({ marker, className }: MarkerDotProps) {
  return (
    <span
      className={cn(
        "relative inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-neutral-950",
        marker === "fair" && "bg-neutral-950",
        marker === "watch" && "bg-white",
        marker === "resist" && "bg-white",
        className,
      )}
      aria-hidden="true"
    >
      {marker === "resist" && <span className="absolute inset-[2px] rounded-full bg-neutral-950" />}
    </span>
  );
}
