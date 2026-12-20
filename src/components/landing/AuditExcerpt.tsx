import { Check, FileText, X } from "lucide-react";

import cn from "@/lib/utils";

import type { ReactNode } from "react";

// Fixed report header text, as the CLI writes it
const DISCLAIMER =
  "AI-assisted independent reimplementation. This report records the process used; it is not legal advice and does not guarantee the absence of infringement. The user who ran this process is responsible for its use.";

/** A file path, set in the terminal face */
const Code = ({ children }: { children: ReactNode }) => (
  <code className="font-mono font-stretch-semi-condensed text-foreground text-xs">
    {children}
  </code>
);

interface CheckLine {
  name: string;
  passed: boolean;
  /** Verdict word, when it differs from the usual passed or FAILED */
  verdict?: string;
  detail: string;
  /** Indented lines under the check */
  items?: ReactNode[];
}

// Sample checks from a made-up run that the audit stopped, in report order
const checks: CheckLine[] = [
  {
    name: "Filter leak check",
    passed: true,
    verdict: "passed",
    detail: "(1 fix round(s), 2 flagged for review)",
  },
  {
    name: "Code clones",
    passed: true,
    detail:
      "64 rebuild file(s) against 71 original file(s); highest similarity 0.18 (fails above 0.30), longest shared run 9 tokens (fails at 25 or more); pairs above 0.15 are listed",
    items: [
      <>
        <Code>build/src/lib/sort.ts</Code>: similarity 0.18, longest run 9
        tokens
      </>,
    ],
  },
  {
    name: "Text overlap",
    passed: true,
    detail:
      "38 rebuild text(s) against 41 original text(s); any shared run of 12 or more tokens fails",
  },
  {
    name: "Images",
    passed: false,
    detail:
      "6 rebuild image(s) against 9 original image(s); a match is 6 bits or fewer apart on a 64-bit perceptual hash; 0 skipped",
    items: [
      <>
        <Code>build/public/icon.png</Code> matches an original image (3 bits
        apart)
      </>,
    ],
  },
  {
    name: "Names and markers",
    passed: true,
    detail: "58 rebuild text file(s) searched",
  },
  {
    name: "Identical files",
    passed: true,
    detail:
      "64 rebuild file(s) against 71 original file(s) by SHA-256 (files under 64 bytes and canonical license texts are left out)",
  },
  {
    name: "Split small files",
    passed: true,
    detail: "7 file(s) under 64 bytes joined per kind and compared",
  },
  {
    name: "Dependencies",
    passed: true,
    detail:
      "the original is not a package; 1 manifest(s) and 23 dependencies read",
  },
];

const Mark = ({ passed }: { passed: boolean }) => {
  const Icon = passed ? Check : X;

  return (
    <Icon
      aria-hidden="true"
      className={cn(
        "mt-0.5 size-4 shrink-0",
        passed ? "text-primary" : "text-destructive",
      )}
    />
  );
};

const Verdict = ({ passed, word }: { passed: boolean; word?: string }) => (
  <span
    className={cn(
      "font-semibold",
      passed ? "text-primary" : "text-destructive",
    )}
  >
    {word ?? (passed ? "passed" : "FAILED")}
  </span>
);

const Heading = ({ children }: { children: ReactNode }) => (
  <p className="font-semibold">
    <span aria-hidden="true" className="text-muted-foreground">
      ##{" "}
    </span>
    {children}
  </p>
);

/**
 * A trimmed, styled excerpt of `audit/REPORT.md` in the CLI's own format, with
 * a word and a mark on every verdict.
 */
const AuditExcerpt = ({ className }: { className?: string }) => (
  <figure className={cn("flex flex-col gap-3", className)}>
    <div className="overflow-hidden rounded-2xl border bg-background">
      <div className="flex items-center gap-2 border-b px-4 py-2.5 font-mono font-stretch-semi-condensed text-muted-foreground text-xs">
        <FileText aria-hidden="true" className="size-3.5" />
        audit/REPORT.md
      </div>

      <div className="flex flex-col gap-5 p-5 text-sm leading-relaxed sm:p-6">
        <div className="flex flex-col gap-3">
          <p className="font-bold text-xl">Provenance report</p>
          <p className="border-l-2 pl-3 text-muted-foreground">{DISCLAIMER}</p>
          <p className="flex items-center gap-2">
            Audit result:
            <span className="inline-flex items-center gap-1 font-bold text-destructive">
              <X aria-hidden="true" className="size-4" />
              Failed
            </span>
          </p>
          <p className="text-muted-foreground">Not signed.</p>
        </div>

        <div className="flex flex-col gap-2">
          <Heading>Failures</Heading>
          <ul className="flex flex-col gap-1">
            <li className="flex gap-2">
              <Mark passed={false} />
              <span>assets: 1 image match(es)</span>
            </li>
          </ul>
        </div>

        <p className="text-center font-mono font-stretch-semi-condensed text-muted-foreground text-xs">
          Target, attestations and models left out of this excerpt
        </p>

        <div className="flex flex-col gap-2">
          <Heading>Checks</Heading>
          <ul className="flex flex-col divide-y rounded-xl border">
            {checks.map(({ name, passed, verdict, detail, items }) => (
              <li key={name} className="flex gap-2.5 px-4 py-3">
                <Mark passed={passed} />
                <div className="flex min-w-0 flex-col gap-1.5">
                  <p>
                    <span className="font-semibold">{name}:</span>{" "}
                    <Verdict passed={passed} word={verdict} />
                    {verdict ? " " : ". "}
                    <span className="text-muted-foreground">{detail}</span>
                  </p>
                  {items && (
                    <ul className="flex flex-col gap-1 border-l-2 pl-3">
                      {items.map((item, i) => (
                        <li
                          // biome-ignore lint/suspicious/noArrayIndexKey: static, never reordered
                          key={i}
                          className={cn(
                            "break-words",
                            passed
                              ? "text-muted-foreground"
                              : "text-destructive",
                          )}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <Heading>Coverage</Heading>
      </div>
    </div>

    <figcaption className="text-center text-muted-foreground text-xs">
      A trimmed sample report from a made-up run the audit stopped, not the run
      shown above. Its files and findings are made up.
    </figcaption>
  </figure>
);

export default AuditExcerpt;
