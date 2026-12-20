import { Check, Search, X } from "lucide-react";

import cn from "@/lib/utils";

import type { ReactNode } from "react";

// Sample parity result, matching the sample run in the hero
const CHECKED = 21;
const DIFFERS = new Set([6, 13, 19]);

/** A line of placeholder text, drawn as a bar */
const Bar = ({ className }: { className?: string }) => (
  <span
    aria-hidden="true"
    className={cn("block h-2 rounded-full bg-muted-foreground/25", className)}
  />
);

const Window = ({
  title,
  kind,
  children,
}: {
  title: string;
  kind: string;
  children: ReactNode;
}) => (
  <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-background shadow-tin-1000/10 shadow-xl">
    <div className="flex items-center gap-2 border-b px-4 py-2.5">
      <span
        aria-hidden="true"
        className="size-2.5 rounded-full border-2 border-muted-foreground"
      />
      <span className="min-w-0 flex-1 truncate font-mono font-stretch-semi-condensed text-muted-foreground text-xs">
        {title}
      </span>
      <span className="font-semibold text-xs">{kind}</span>
    </div>
    <div className="flex h-64 min-w-0">{children}</div>
  </div>
);

/** The original: a sidebar app with folders on the left */
const Original = () => (
  <Window title="notes.example.com" kind="Original">
    <div className="flex w-2/5 flex-col gap-3 border-r bg-muted p-3">
      <div className="flex h-7 items-center gap-1.5 rounded-md border bg-background px-2">
        <Search aria-hidden="true" className="size-3 text-muted-foreground" />
        <Bar className="w-1/2" />
      </div>
      <ul className="flex flex-col gap-1 text-xs">
        <li className="rounded-md bg-background px-2 py-1.5 font-semibold">
          All notes
        </li>
        <li className="px-2 py-1.5 text-muted-foreground">Pinned</li>
        <li className="px-2 py-1.5 text-muted-foreground">Trash</li>
      </ul>
      <div className="mt-auto flex flex-col gap-2 border-t pt-3">
        <Bar className="w-4/5" />
        <Bar className="w-3/5" />
        <Bar className="w-2/3" />
      </div>
    </div>
    <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <span
        aria-hidden="true"
        className="block h-3 w-1/2 rounded-full bg-foreground/70"
      />
      <Bar className="w-1/4 bg-muted-foreground/40" />
      <div className="mt-2 flex flex-col gap-2.5">
        <Bar className="w-full" />
        <Bar className="w-11/12" />
        <Bar className="w-4/5" />
        <Bar className="w-full" />
        <Bar className="w-2/3" />
      </div>
      <div className="mt-auto flex gap-2">
        <span className="rounded-full border px-2 py-0.5 text-muted-foreground text-xs">
          work
        </span>
        <span className="rounded-full border px-2 py-0.5 text-muted-foreground text-xs">
          ideas
        </span>
      </div>
    </div>
  </Window>
);

/** The rebuild: the same behaviors, with its own layout and words */
const Rebuild = () => (
  <Window title="jotter" kind="Rebuild">
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex items-center gap-4 border-b px-4 text-xs">
        <span className="border-primary border-b-2 py-2.5 font-semibold">
          Notes
        </span>
        <span className="py-2.5 text-muted-foreground">Starred</span>
        <span className="py-2.5 text-muted-foreground">Bin</span>
        <span className="ml-auto rounded-md bg-primary px-2 py-1 font-semibold text-primary-foreground">
          New
        </span>
      </div>
      <div className="flex min-h-0 flex-1">
        <ul className="flex w-2/5 flex-col gap-2 border-r p-3">
          <li className="flex flex-col gap-1.5 rounded-md border-primary border-l-2 bg-muted p-2">
            <Bar className="w-4/5 bg-foreground/60" />
            <Bar className="w-1/2" />
          </li>
          <li className="flex flex-col gap-1.5 p-2">
            <Bar className="w-3/4" />
            <Bar className="w-2/5" />
          </li>
          <li className="flex flex-col gap-1.5 p-2">
            <Bar className="w-2/3" />
            <Bar className="w-1/2" />
          </li>
        </ul>
        <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
          <span
            aria-hidden="true"
            className="block h-3 w-3/5 rounded-full bg-foreground/70"
          />
          <div className="mt-1 flex flex-col gap-2.5">
            <Bar className="w-full" />
            <Bar className="w-11/12" />
            <Bar className="w-4/5" />
            <Bar className="w-full" />
          </div>
          <div className="mt-auto flex gap-2">
            <span className="rounded-md bg-muted px-2 py-0.5 text-muted-foreground text-xs">
              #work
            </span>
            <span className="rounded-md bg-muted px-2 py-0.5 text-muted-foreground text-xs">
              #ideas
            </span>
          </div>
        </div>
      </div>
    </div>
  </Window>
);

/** The parity headline, one cell per checked behavior */
const ParityStrip = () => {
  const matching = CHECKED - DIFFERS.size;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border bg-background p-5 md:flex-row md:items-center md:gap-6">
      <p className="shrink-0 font-mono font-stretch-semi-condensed text-sm">
        <span className="font-semibold">Parity</span>{" "}
        <span className="text-primary">
          {matching} of {CHECKED}
        </span>{" "}
        <span className="text-muted-foreground">checked behaviors match</span>
      </p>

      <div
        role="img"
        aria-label={`${matching} of ${CHECKED} checked behaviors match the original, ${DIFFERS.size} differ`}
        className="flex min-w-0 flex-1 gap-1"
      >
        {Array.from({ length: CHECKED }, (_, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed cells, never reordered
            key={i}
            className={cn(
              "h-3 flex-1 rounded-sm",
              DIFFERS.has(i) ? "bg-destructive" : "bg-primary",
            )}
          />
        ))}
      </div>

      <ul className="flex shrink-0 gap-4 text-sm">
        <li className="flex items-center gap-1.5">
          <Check aria-hidden="true" className="size-4 text-primary" />
          {matching} match
        </li>
        <li className="flex items-center gap-1.5">
          <X aria-hidden="true" className="size-4 text-destructive" />
          {DIFFERS.size} differ
        </li>
      </ul>
    </div>
  );
};

/**
 * Before and after: the original tool and its rebuild side by side, with the
 * parity result from Verify.
 */
const BeforeAfter = ({ className }: { className?: string }) => (
  <figure className={cn("flex flex-col gap-6", className)}>
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Original />
      <Rebuild />
    </div>
    <ParityStrip />
    <figcaption className="text-center text-muted-foreground text-xs">
      A sample comparison. The apps, their names and the numbers are made up.
    </figcaption>
  </figure>
);

export default BeforeAfter;
