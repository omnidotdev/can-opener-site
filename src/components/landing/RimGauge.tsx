import { useEffect, useState } from "react";

import cn from "@/lib/utils";

const STAGES = [
  "Scout",
  "Study",
  "Filter",
  "Review",
  "Build",
  "Verify",
  "Audit",
] as const;

// Geometry in viewBox units
const WIDTH = 520;
const HEIGHT = 460;
const CX = 260;
const CY = 230;
const RIM_OUTER = 150;
const RIM_INNER = 136;
const CUT = 143;
const LID = 126;
const TICK = 160;
const LABEL = 174;

// Timing for the cut, in milliseconds
const SEGMENT_TIME = 900;
const OPEN_DELAY = 500;
const HOLD_OPEN = 2800;
const CLOSE_TIME = 700;
const FIRST_HOLD = 1600;

const SEGMENT = 360 / STAGES.length;

/** Point on a circle around the can, with 0 degrees at the top, clockwise */
const polar = (radius: number, degrees: number) => {
  const radians = ((degrees - 90) * Math.PI) / 180;
  return {
    x: CX + radius * Math.cos(radians),
    y: CY + radius * Math.sin(radians),
  };
};

const anchorFor = (x: number) => {
  if (Math.abs(x - CX) < 8) return "middle";
  return x > CX ? "start" : "end";
};

interface Props {
  className?: string;
}

/**
 * Rim gauge: a can seen from above. A cutting wheel rides the rim while the
 * stages light up in turn, and the lid lifts when the cut is done. Under
 * reduced motion, and before hydration, it shows the finished cut.
 */
const RimGauge = ({ className }: Props) => {
  // Start from the finished state so the server render and reduced motion
  // both show the opened can
  const [progress, setProgress] = useState<number>(STAGES.length);
  const [open, setOpen] = useState(true);
  const [cutVisible, setCutVisible] = useState(true);
  const [instant, setInstant] = useState(false);
  const [cutting, setCutting] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    let cancelled = false;

    const at = (delay: number, run: () => void) => {
      timers.push(
        setTimeout(() => {
          if (!cancelled) run();
        }, delay),
      );
    };

    const cycle = (startDelay: number) => {
      let t = startDelay;

      // Close the lid and let the old cut fade
      at(t, () => {
        setOpen(false);
        setCutVisible(false);
      });
      t += CLOSE_TIME;

      // Snap back to the start: a full turn lands on the same spot
      at(t, () => {
        setInstant(true);
        setProgress(0);
      });
      t += 60;

      at(t, () => {
        setInstant(false);
        setCutVisible(true);
        setCutting(true);
      });
      t += 200;

      for (let step = 1; step <= STAGES.length; step++) {
        at(t, () => setProgress(step));
        t += SEGMENT_TIME;
      }

      at(t, () => setCutting(false));
      t += OPEN_DELAY;
      at(t, () => setOpen(true));
      t += HOLD_OPEN;

      at(t, () => cycle(0));
    };

    cycle(FIRST_HOLD);

    const stop = () => {
      if (!query.matches) return;
      cancelled = true;
      for (const timer of timers) clearTimeout(timer);
      setInstant(true);
      setProgress(STAGES.length);
      setCutVisible(true);
      setCutting(false);
      setOpen(true);
    };

    query.addEventListener("change", stop);

    return () => {
      cancelled = true;
      for (const timer of timers) clearTimeout(timer);
      query.removeEventListener("change", stop);
    };
  }, []);

  const angle = progress * SEGMENT;
  const ease = instant
    ? "none"
    : `transform ${SEGMENT_TIME}ms cubic-bezier(0.45, 0, 0.55, 1)`;

  return (
    <figure className={cn("relative mx-auto w-full", className)}>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-labelledby="rim-gauge-title"
        className="h-auto w-full overflow-visible"
      >
        <title id="rim-gauge-title">
          A can seen from above. A cutting wheel travels around the rim through
          seven stages: Scout, Study, Filter, Review, Build, Verify and Audit.
          When the cut is complete, the lid lifts.
        </title>

        {/* Can body and rims */}
        <circle
          cx={CX}
          cy={CY}
          r={RIM_OUTER + 6}
          className="fill-tin-200 dark:fill-tin-900"
        />
        <circle
          cx={CX}
          cy={CY}
          r={RIM_OUTER}
          className="fill-tin-300 stroke-tin-400 dark:fill-tin-800 dark:stroke-tin-700"
          strokeWidth={1.5}
        />
        <circle
          cx={CX}
          cy={CY}
          r={RIM_INNER}
          className="fill-tin-100 stroke-tin-400 dark:fill-tin-950 dark:stroke-tin-700"
          strokeWidth={1.5}
        />

        {/* Cut groove and the cut so far */}
        <circle
          cx={CX}
          cy={CY}
          r={CUT}
          fill="none"
          strokeWidth={1}
          strokeDasharray="2 5"
          className="stroke-tin-500 dark:stroke-tin-600"
        />
        <circle
          cx={CX}
          cy={CY}
          r={CUT}
          fill="none"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset={100 * (1 - progress / STAGES.length)}
          strokeWidth={5}
          strokeLinecap="round"
          transform={`rotate(-90 ${CX} ${CY})`}
          className="stroke-primary"
          style={{
            opacity: cutVisible ? 1 : 0,
            transition: instant
              ? "none"
              : `stroke-dashoffset ${SEGMENT_TIME}ms cubic-bezier(0.45, 0, 0.55, 1), opacity ${CLOSE_TIME}ms ease`,
          }}
        />

        {/* Light under the lid, seen through the crescent once it lifts */}
        <circle
          cx={CX}
          cy={CY}
          r={LID}
          className="fill-lid-400"
          style={{
            opacity: open ? 1 : 0,
            transition: `opacity ${CLOSE_TIME}ms ease`,
          }}
        />

        {/* The lid */}
        <g
          style={{
            transform: open
              ? "translate(-11px, -14px) scale(1.03)"
              : "translate(0, 0) scale(1)",
            transformOrigin: `${CX}px ${CY}px`,
            transition: `transform ${CLOSE_TIME}ms cubic-bezier(0.2, 0.8, 0.2, 1)`,
          }}
        >
          <circle
            cx={CX}
            cy={CY}
            r={LID}
            className="fill-tin-200 stroke-tin-400 dark:fill-tin-800 dark:stroke-tin-600"
            strokeWidth={1.5}
          />
          <circle
            cx={CX}
            cy={CY}
            r={96}
            fill="none"
            strokeWidth={1.5}
            className="stroke-tin-300 dark:stroke-tin-700"
          />
          <circle
            cx={CX}
            cy={CY}
            r={68}
            fill="none"
            strokeWidth={1.5}
            className="stroke-tin-300 dark:stroke-tin-700"
          />
          <circle
            cx={CX}
            cy={CY}
            r={34}
            className="fill-tin-300 dark:fill-tin-700"
          />
          <circle
            cx={CX}
            cy={CY}
            r={14}
            className="fill-tin-200 dark:fill-tin-800"
          />
        </g>

        {/* Stage ticks and names */}
        {STAGES.map((stage, i) => {
          const at = (i + 0.5) * SEGMENT;
          const tick = polar(TICK, at);
          const label = polar(LABEL, at);
          const lit = progress > i;

          return (
            <g key={stage}>
              <circle
                cx={tick.x}
                cy={tick.y}
                r={lit ? 5 : 3.5}
                className={cn(
                  "transition-all duration-300 motion-reduce:transition-none",
                  lit ? "fill-primary" : "fill-muted-foreground",
                )}
              />
              <text
                x={label.x}
                y={label.y}
                textAnchor={anchorFor(label.x)}
                dominantBaseline="middle"
                fontSize={19}
                className={cn(
                  "font-semibold transition-colors duration-300 motion-reduce:transition-none",
                  lit ? "fill-primary" : "fill-muted-foreground",
                )}
              >
                {stage}
              </text>
            </g>
          );
        })}

        {/* Cutting wheel, riding the end of the cut */}
        <g
          style={{
            transform: `rotate(${angle}deg)`,
            transformOrigin: `${CX}px ${CY}px`,
            transition: ease,
          }}
        >
          <g transform={`translate(${CX} ${CY - CUT})`}>
            <g className={cn(cutting && "rim-wheel-spin")}>
              <circle
                r={15}
                fill="none"
                strokeWidth={5}
                strokeDasharray="3.2 2.7"
                className="stroke-primary"
              />
              <circle r={12} className="fill-primary" />
              <circle r={4.5} className="fill-background" />
            </g>
          </g>
        </g>
      </svg>
    </figure>
  );
};

export default RimGauge;
