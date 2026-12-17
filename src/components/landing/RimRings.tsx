import cn from "@/lib/utils";

/**
 * Concentric rims, the can seen from above, drawn behind a section
 */
const RimRings = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    aria-hidden="true"
    className={cn("pointer-events-none", className)}
  >
    {[196, 168, 140, 112].map((r, i) => (
      <circle
        key={r}
        cx="200"
        cy="200"
        r={r}
        stroke="currentColor"
        strokeWidth={i === 0 ? 1 : 0.75}
        strokeDasharray={i % 2 ? "2 6" : undefined}
      />
    ))}
  </svg>
);

export default RimRings;
