import cn from "@/lib/utils";

import type { CSSProperties, ReactNode } from "react";

export type Tone =
  | "plain"
  | "muted"
  | "dim"
  | "pass"
  | "fail"
  | "warn"
  | "add"
  | "del";

export type TermLine =
  | { type: "cmd"; text: string }
  | { type: "out"; parts: [Tone, string][] }
  | { type: "gap" };

const toneClass: Record<Tone, string> = {
  plain: "text-tin-100",
  muted: "text-tin-300",
  dim: "text-tin-400",
  pass: "text-lid-400",
  fail: "text-term-red",
  warn: "text-term-amber",
  add: "text-lid-400",
  del: "text-term-red",
};

// Timing for the typed playback, in seconds
const CHAR_TIME = 0.035;
const AFTER_COMMAND = 0.35;
const PER_LINE = 0.07;
const BEFORE_COMMAND = 0.9;

interface Props {
  title: string;
  lines: TermLine[];
  /** Play the session back line by line. Static under reduced motion */
  animate?: boolean;
  footer?: ReactNode;
  className?: string;
}

/**
 * A terminal window. It is dark in both themes, like the shell it shows.
 */
const Terminal = ({
  title,
  lines,
  animate = false,
  footer,
  className,
}: Props) => {
  let clock = 0.4;

  const rendered = lines.map((line, i) => {
    if (line.type === "gap") {
      clock += PER_LINE;
      return (
        // biome-ignore lint/suspicious/noArrayIndexKey: static, never reordered
        <span key={i} className="block">
          {"\u00a0"}
        </span>
      );
    }

    if (line.type === "cmd") {
      if (i > 0) clock += BEFORE_COMMAND;
      const start = clock;
      const duration = line.text.length * CHAR_TIME;
      clock += duration + AFTER_COMMAND;

      return (
        // biome-ignore lint/suspicious/noArrayIndexKey: static, never reordered
        <span key={i} className="block">
          <span className="select-none text-lid-400">$ </span>
          <span
            className={cn("text-tin-50", animate && "term-type")}
            style={
              {
                "--chars": line.text.length,
                "--delay": `${start}s`,
                "--type-duration": `${duration}s`,
              } as CSSProperties
            }
          >
            {line.text}
          </span>
        </span>
      );
    }

    const delay = clock;
    clock += PER_LINE;

    return (
      <span
        // biome-ignore lint/suspicious/noArrayIndexKey: static, never reordered
        key={i}
        className={cn(
          "block",
          animate && "animate-term-in motion-reduce:animate-none",
        )}
        style={{ "--delay": `${delay}s` } as CSSProperties}
      >
        {line.parts.map(([tone, text], j) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static, never reordered
          <span key={j} className={toneClass[tone]}>
            {text}
          </span>
        ))}
      </span>
    );
  });

  return (
    <figure
      className={cn(
        "min-w-0 overflow-hidden rounded-2xl border border-tin-800 bg-tin-950 shadow-2xl shadow-tin-1000/40",
        className,
      )}
    >
      <figcaption className="flex items-center gap-2 border-tin-800 border-b px-4 py-2.5 font-mono font-stretch-semi-condensed text-tin-400 text-xs">
        <span
          aria-hidden="true"
          className="size-2.5 rounded-full border-2 border-tin-600"
        />
        {title}
      </figcaption>

      <pre className="overflow-x-auto p-4 font-mono font-stretch-semi-condensed text-xs leading-relaxed sm:p-5 sm:text-sm">
        <code>
          {rendered}
          {animate && (
            <span
              aria-hidden="true"
              className="inline-block h-4 w-2 translate-y-0.5 animate-caret bg-lid-400 motion-reduce:animate-none"
            />
          )}
        </code>
      </pre>

      {footer}
    </figure>
  );
};

export default Terminal;
