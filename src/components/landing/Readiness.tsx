import { Check, Minus, X } from "lucide-react";

import useInView from "@/lib/hooks/useInView";
import cn from "@/lib/utils";
import RimGauge from "./RimGauge";
import SectionHeading from "./SectionHeading";

type Status = "pass" | "fail" | "warn";

interface Row {
  area: string;
  before: [Status, string];
  after: [Status, string];
}

const rows: Row[] = [
  {
    area: "Secrets in files",
    before: ["fail", "1 found"],
    after: ["pass", "None"],
  },
  {
    area: "Secrets in past commits",
    before: ["fail", "1 found"],
    after: ["pass", "None"],
  },
  {
    area: "SPDX headers",
    before: ["fail", "0 of 2 source files"],
    after: ["pass", "2 of 2"],
  },
  {
    area: "Community files",
    before: ["fail", "1 of 3 ready"],
    after: ["pass", "3 of 3"],
  },
  {
    area: "Proprietary code",
    before: ["fail", "2 markers"],
    after: ["pass", "None"],
  },
  {
    area: "License, README, CI",
    before: ["pass", "Present"],
    after: ["pass", "Present, plus a readiness gate"],
  },
];

const statusMeta: Record<
  Status,
  { label: string; Icon: typeof Check; className: string }
> = {
  pass: { label: "Pass", Icon: Check, className: "text-primary" },
  fail: { label: "Fail", Icon: X, className: "text-destructive" },
  warn: { label: "Needs a look", Icon: Minus, className: "text-warn" },
};

const StatusCell = ({ status }: { status: [Status, string] }) => {
  const [kind, text] = status;
  const { label, Icon, className } = statusMeta[kind];

  return (
    <td className="px-4 py-3 align-top">
      <span className="flex items-start gap-2">
        <Icon
          aria-hidden="true"
          className={cn("mt-0.5 size-4 shrink-0", className)}
        />
        <span>
          <span className="sr-only">{label}: </span>
          {text}
        </span>
      </span>
    </td>
  );
};

const Snippet = ({ children }: { children: string }) => (
  <code className="font-mono font-stretch-semi-condensed text-foreground text-sm">
    {children}
  </code>
);

/**
 * Readiness: the 0 to 100 score, before and after `open`.
 */
const Readiness = () => {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="readiness" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title="Know how ready you are before you publish">
          <Snippet>can-opener check</Snippet> is read only. It scans the working
          tree and every commit in history, scores the repository from 0 to 100,
          and lists each thing holding the score down.
        </SectionHeading>

        <div
          ref={ref}
          className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10"
        >
          <div className="flex justify-center gap-6 sm:gap-12 lg:col-span-5">
            <RimGauge score={38} label="Before" drawn={inView} />
            <RimGauge score={100} label="After open" drawn={inView} />
          </div>

          <div className="min-w-0 overflow-x-auto rounded-2xl border bg-card lg:col-span-7">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Readiness of the sample repository before and after running open
              </caption>
              <thead className="border-b text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Area
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Before
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    After open
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map((row) => (
                  <tr key={row.area}>
                    <th scope="row" className="px-4 py-3 align-top font-medium">
                      {row.area}
                    </th>
                    <StatusCell status={row.before} />
                    <StatusCell status={row.after} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border bg-card p-6">
            <h3 className="font-semibold">Gate it in CI</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              <Snippet>--min-score</Snippet> exits non-zero below the threshold,
              so a pull request that leaks a key fails its checks.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-muted p-3 font-mono font-stretch-semi-condensed text-xs">
              <code>can-opener check --min-score 90</code>
            </pre>
          </div>
          <div className="rounded-2xl border bg-card p-6">
            <h3 className="font-semibold">Feed it to your tools</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              <Snippet>--json</Snippet> prints the score, each category, and
              every finding with its file and line.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-muted p-3 font-mono font-stretch-semi-condensed text-xs">
              <code>can-opener check --json &gt; readiness.json</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Readiness;
