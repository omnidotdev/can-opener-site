import cn from "@/lib/utils";

import type { CSSProperties } from "react";

interface Props {
  score: number;
  label: string;
  /** Draw the cut. Before this the rim is uncut, so the arc can travel in */
  drawn: boolean;
  className?: string;
}

const RADIUS = 52;

/**
 * The readiness score drawn as the cut around a can's rim: the opener travels
 * clockwise from the top, and at 100 the lid comes free
 */
const RimGauge = ({ score, label, drawn, className }: Props) => {
  const shown = drawn ? score : 0;

  return (
    <figure className={cn("flex flex-col items-center gap-3", className)}>
      <div className="relative size-36 sm:size-44">
        <svg viewBox="0 0 120 120" fill="none" className="size-full">
          <title>{`${label}: readiness ${score} out of 100`}</title>
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            className="stroke-border"
            strokeWidth="10"
          />
          <circle
            cx="60"
            cy="60"
            r={RADIUS - 9}
            className="stroke-border"
            strokeWidth="1"
            strokeDasharray="1.5 3"
          />
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            pathLength={100}
            transform="rotate(-90 60 60)"
            className="rim-cut stroke-primary"
            strokeWidth="10"
            strokeDasharray={`${shown} 100`}
          />
          {/* The opener's cutting wheel, riding the end of the cut */}
          <g
            className="transition-transform duration-1600 ease-out motion-reduce:transition-none"
            style={
              {
                transform: `rotate(${(shown / 100) * 360}deg)`,
                transformOrigin: "60px 60px",
              } as CSSProperties
            }
          >
            <circle
              cx="60"
              cy={60 - RADIUS}
              r="6.5"
              className="fill-background stroke-foreground"
              strokeWidth="2.5"
            />
          </g>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-extrabold font-stretch-semi-expanded text-5xl tabular-nums tracking-tight">
            {score}
          </span>
          <span className="text-muted-foreground text-xs">of 100</span>
        </div>
      </div>
      <figcaption className="font-medium text-sm">{label}</figcaption>
    </figure>
  );
};

export default RimGauge;
