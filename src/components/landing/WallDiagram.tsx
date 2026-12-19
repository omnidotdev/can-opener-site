import cn from "@/lib/utils";

import type { CSSProperties } from "react";

interface Layout {
  width: number;
  height: number;
  panelWidth: number;
  wallX: number;
  wallWidth: number;
  wallBottom: number;
  rows: number[];
  pillHeight: number;
  pillInset: number;
  titleSize: number;
  textSize: number;
  subSize: number;
  stopRadius: number;
  blocked: string[];
  spec: string;
  crossed: string;
  result: string;
  buildSub: string;
  wallLabel: string;
}

// Wide layout for tablets and up
const WIDE: Layout = {
  width: 960,
  height: 404,
  panelWidth: 300,
  wallX: 444,
  wallWidth: 72,
  wallBottom: 364,
  rows: [124, 176, 228, 280, 332],
  pillHeight: 38,
  pillInset: 28,
  titleSize: 22,
  textSize: 15,
  subSize: 14,
  stopRadius: 12,
  blocked: [
    "Source code",
    "Copied text",
    "Images and assets",
    "Names and branding",
  ],
  spec: "Raw behavior spec",
  crossed: "Filtered spec",
  result: "The rebuild",
  buildSub: "Sees only the spec",
  wallLabel: "Filter and leak checks",
};

// Narrow layout for phones, drawn at about one unit per pixel
const NARROW: Layout = {
  width: 360,
  height: 392,
  panelWidth: 146,
  wallX: 166,
  wallWidth: 28,
  wallBottom: 352,
  rows: [104, 156, 208, 260, 312],
  pillHeight: 36,
  pillInset: 10,
  titleSize: 18,
  textSize: 14,
  subSize: 13,
  stopRadius: 9,
  blocked: ["Source code", "Copied text", "Assets", "Names"],
  spec: "Raw spec",
  crossed: "Filtered spec",
  result: "The rebuild",
  buildSub: "Sees only the spec",
  wallLabel: "Filter",
};

const SPEC_ROW = 2;
const SLOT_HALF = 24;
const BRICK = 24;

interface Props {
  layout: Layout;
  className?: string;
}

const Diagram = ({ layout, className }: Props) => {
  const {
    width,
    height,
    panelWidth,
    wallX,
    wallWidth,
    wallBottom,
    rows,
    pillHeight,
    pillInset,
    titleSize,
    textSize,
    subSize,
    stopRadius,
  } = layout;

  const buildX = width - panelWidth;
  const pillWidth = panelWidth - pillInset * 2;
  const pillRight = pillInset + pillWidth;
  const wallTop = 16;
  const wallRight = wallX + wallWidth;
  const slotY = rows[SPEC_ROW];
  const packet = 12;

  // Course lines and staggered joints of the wall, above and below the slot
  const courses: number[] = [];
  for (let y = wallTop + BRICK; y < wallBottom; y += BRICK) {
    if (Math.abs(y - slotY) > SLOT_HALF) courses.push(y);
  }

  const joints: { x: number; y1: number; y2: number }[] = [];
  for (let y = wallTop, row = 0; y < wallBottom; y += BRICK, row++) {
    const y2 = Math.min(y + BRICK, wallBottom);
    const inSlot = y2 > slotY - SLOT_HALF && y < slotY + SLOT_HALF;
    if (inSlot) continue;
    const x = wallX + (row % 2 === 0 ? wallWidth / 2 : wallWidth / 4);
    joints.push({ x, y1: y, y2 });
    if (row % 2 === 1 && wallWidth > 40) {
      joints.push({ x: wallX + (wallWidth * 3) / 4, y1: y, y2 });
    }
  }

  let blockedIndex = 0;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="The study side holds source code, copied text, assets and names, and all of them stop at the wall. Only the spec passes through the filter in the wall, and the build side works from the filtered spec alone."
      className={cn("h-auto w-full", className)}
    >
      {/* Study side */}
      <rect
        x={1}
        y={1}
        width={panelWidth - 2}
        height={height - 2}
        rx={20}
        className="fill-card stroke-border"
        strokeWidth={1.5}
      />
      <text
        x={pillInset}
        y={44}
        fontSize={titleSize}
        className="fill-foreground font-bold"
      >
        Study
      </text>
      <text
        x={pillInset}
        y={68}
        fontSize={subSize}
        className="fill-muted-foreground"
      >
        Sees the original
      </text>

      {/* Build side */}
      <rect
        x={buildX + 1}
        y={1}
        width={panelWidth - 2}
        height={height - 2}
        rx={20}
        className="fill-card stroke-border"
        strokeWidth={1.5}
      />
      <text
        x={buildX + pillInset}
        y={44}
        fontSize={titleSize}
        className="fill-foreground font-bold"
      >
        Build
      </text>
      <text
        x={buildX + pillInset}
        y={68}
        fontSize={subSize}
        className="fill-muted-foreground"
      >
        {layout.buildSub}
      </text>

      {/* The wall, with a single slot where the filter sits */}
      <rect
        x={wallX}
        y={wallTop}
        width={wallWidth}
        height={slotY - SLOT_HALF - wallTop}
        rx={4}
        className="fill-tin-300 dark:fill-tin-700"
      />
      <rect
        x={wallX}
        y={slotY + SLOT_HALF}
        width={wallWidth}
        height={wallBottom - slotY - SLOT_HALF}
        rx={4}
        className="fill-tin-300 dark:fill-tin-700"
      />
      {courses.map((y) => (
        <line
          key={`course-${y}`}
          x1={wallX}
          x2={wallRight}
          y1={y}
          y2={y}
          strokeWidth={2}
          className="stroke-background"
        />
      ))}
      {joints.map(({ x, y1, y2 }) => (
        <line
          key={`joint-${x}-${y1}`}
          x1={x}
          x2={x}
          y1={y1}
          y2={y2}
          strokeWidth={2}
          className="stroke-background"
        />
      ))}
      <rect
        x={wallX - 2}
        y={slotY - SLOT_HALF - 4}
        width={wallWidth + 4}
        height={4}
        rx={2}
        className="fill-primary"
      />
      <rect
        x={wallX - 2}
        y={slotY + SLOT_HALF}
        width={wallWidth + 4}
        height={4}
        rx={2}
        className="fill-primary"
      />
      <text
        x={wallX + wallWidth / 2}
        y={height - 12}
        textAnchor="middle"
        fontSize={subSize}
        className="fill-muted-foreground font-semibold"
      >
        {layout.wallLabel}
      </text>

      {/* What the study side holds, and where each item ends up */}
      {rows.map((y, i) => {
        const isSpec = i === SPEC_ROW;
        const label = isSpec ? layout.spec : layout.blocked[blockedIndex++];
        const trackStart = pillRight + 4;
        const stopX = wallX;
        const specEnd = buildX + pillInset - 4;
        const delay = [0, 0.7, 0.35, 1.4, 1.05][i];

        return (
          <g key={label}>
            <rect
              x={pillInset}
              y={y - pillHeight / 2}
              width={pillWidth}
              height={pillHeight}
              rx={10}
              strokeWidth={1.5}
              className={cn(
                "fill-background",
                isSpec ? "stroke-primary" : "stroke-border",
              )}
            />
            <text
              x={pillInset + 14}
              y={y}
              dominantBaseline="middle"
              fontSize={textSize}
              className={cn(
                isSpec ? "fill-foreground font-semibold" : "fill-foreground",
              )}
            >
              {label}
            </text>

            {isSpec ? (
              <>
                <line
                  x1={trackStart}
                  x2={specEnd - 8}
                  y1={y}
                  y2={y}
                  strokeWidth={2.5}
                  className="stroke-primary"
                />
                <path
                  d={`M ${specEnd} ${y} l -10 -6 v 12 z`}
                  className="fill-primary"
                />
                <rect
                  x={trackStart}
                  y={y - packet / 2}
                  width={packet}
                  height={packet}
                  rx={3}
                  className="wall-pass fill-primary"
                  style={
                    {
                      "--travel": `${specEnd - trackStart - packet - 10}px`,
                      "--delay": `${delay}s`,
                    } as CSSProperties
                  }
                />
              </>
            ) : (
              <>
                <line
                  x1={trackStart}
                  x2={stopX - stopRadius}
                  y1={y}
                  y2={y}
                  strokeWidth={1.5}
                  strokeDasharray="4 5"
                  className="stroke-muted-foreground"
                />
                <rect
                  x={trackStart}
                  y={y - packet / 2}
                  width={packet}
                  height={packet}
                  rx={3}
                  className="wall-bounce fill-muted-foreground"
                  style={
                    {
                      "--travel": `${stopX - stopRadius - trackStart - packet}px`,
                      "--delay": `${delay}s`,
                    } as CSSProperties
                  }
                />
                <circle
                  cx={stopX}
                  cy={y}
                  r={stopRadius}
                  strokeWidth={1.5}
                  className="fill-background stroke-foreground"
                />
                <path
                  d={`M ${stopX - stopRadius / 2.6} ${y - stopRadius / 2.6} L ${stopX + stopRadius / 2.6} ${y + stopRadius / 2.6} M ${stopX + stopRadius / 2.6} ${y - stopRadius / 2.6} L ${stopX - stopRadius / 2.6} ${y + stopRadius / 2.6}`}
                  strokeWidth={2}
                  strokeLinecap="round"
                  className="stroke-foreground"
                />
              </>
            )}
          </g>
        );
      })}

      {/* Build side: the filtered spec arrives and becomes the rebuild */}
      {[
        { y: rows[SPEC_ROW], label: layout.crossed, accent: true },
        { y: rows[4], label: layout.result, accent: false },
      ].map(({ y, label, accent }) => (
        <g key={label}>
          <rect
            x={buildX + pillInset}
            y={y - pillHeight / 2}
            width={pillWidth}
            height={pillHeight}
            rx={10}
            strokeWidth={1.5}
            className={cn(
              accent
                ? "fill-background stroke-primary"
                : "fill-background stroke-border",
            )}
          />
          <text
            x={buildX + pillInset + 14}
            y={y}
            dominantBaseline="middle"
            fontSize={textSize}
            className="fill-foreground font-semibold"
          >
            {label}
          </text>
        </g>
      ))}
      <line
        x1={buildX + panelWidth / 2}
        x2={buildX + panelWidth / 2}
        y1={rows[SPEC_ROW] + pillHeight / 2 + 4}
        y2={rows[4] - pillHeight / 2 - 12}
        strokeWidth={2}
        className="stroke-muted-foreground"
      />
      <path
        d={`M ${buildX + panelWidth / 2} ${rows[4] - pillHeight / 2 - 3} l -6 -10 h 12 z`}
        className="fill-muted-foreground"
      />
    </svg>
  );
};

/**
 * Clean-room wall: study on one side, build on the other, and only the
 * filtered spec passing between them. A wide drawing on tablets and up, a
 * narrow one on phones.
 */
const WallDiagram = ({ className }: { className?: string }) => (
  <figure
    className={cn("rounded-2xl border bg-background p-2 md:p-4", className)}
  >
    <Diagram layout={WIDE} className="hidden md:block" />
    <Diagram layout={NARROW} className="md:hidden" />
    <figcaption className="mt-4 text-center text-muted-foreground text-sm">
      The stack you chose also reaches the build side. Nothing else crosses.
    </figcaption>
  </figure>
);

export default WallDiagram;
