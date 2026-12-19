import { Check, FileText, Minus, X } from "lucide-react";

import cn from "@/lib/utils";

import type { LucideIcon } from "lucide-react";

type Status = "pass" | "warn" | "fail";

const statusStyle: Record<
  Status,
  { icon: LucideIcon; word: string; className: string }
> = {
  pass: { icon: Check, word: "pass", className: "text-primary" },
  warn: { icon: Minus, word: "warn", className: "text-warn" },
  fail: { icon: X, word: "fail", className: "text-destructive" },
};

// Sample findings from a made-up run that the audit stopped
const rows: { status: Status; check: string; detail: string }[] = [
  {
    status: "warn",
    check: "Code clones",
    detail: "One file pair at 0.18 similarity, recorded. The limit is 0.30.",
  },
  {
    status: "pass",
    check: "Shared text",
    detail: "Longest run shared with the original is 5 tokens.",
  },
  {
    status: "fail",
    check: "Images",
    detail: "build/public/icon.png matches an image from the original.",
  },
  {
    status: "pass",
    check: "Names",
    detail: "No names from the original appear in the rebuild.",
  },
  {
    status: "pass",
    check: "Dependencies",
    detail: "The rebuild does not depend on the package it reimplements.",
  },
  {
    status: "pass",
    check: "Coverage",
    detail: "Every file in the rebuild was checked.",
  },
];

/**
 * A styled excerpt of `audit/REPORT.md`, with a word and a mark on every
 * status.
 */
const AuditExcerpt = ({ className }: { className?: string }) => (
  <figure className={cn("flex flex-col gap-3", className)}>
    <div className="overflow-hidden rounded-2xl border bg-background">
      <div className="flex items-center gap-2 border-b px-4 py-2.5 font-mono font-stretch-semi-condensed text-muted-foreground text-xs">
        <FileText aria-hidden="true" className="size-3.5" />
        audit/REPORT.md
      </div>

      <div className="flex flex-col gap-5 p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <p className="font-bold text-xl">Provenance report</p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            This report records the process used. It is not legal advice and
            does not guarantee the absence of infringement.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-semibold">Audit</p>
          <ul className="flex flex-col divide-y rounded-xl border">
            {rows.map(({ status, check, detail }) => {
              const { icon: Icon, word, className: tone } = statusStyle[status];

              return (
                <li
                  key={check}
                  className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
                >
                  <span
                    className={cn(
                      "flex w-20 shrink-0 items-center gap-1.5 font-mono font-semibold font-stretch-semi-condensed text-sm",
                      tone,
                    )}
                  >
                    <Icon aria-hidden="true" className="size-4 self-center" />
                    {word}
                  </span>
                  <span className="w-32 shrink-0 font-semibold text-sm">
                    {check}
                  </span>
                  <span className="text-muted-foreground text-sm leading-relaxed">
                    {detail}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-semibold">Failures</p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The run stops here and the report keeps the failure. Replace the
            image, then run{" "}
            <code className="font-mono font-stretch-semi-condensed text-foreground">
              can audit
            </code>{" "}
            again.
          </p>
        </div>
      </div>
    </div>

    <figcaption className="text-center text-muted-foreground text-xs">
      A sample report from a run the audit stopped. The run and its findings are
      made up.
    </figcaption>
  </figure>
);

export default AuditExcerpt;
