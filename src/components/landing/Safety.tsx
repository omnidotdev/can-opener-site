import { Archive, Copy, Eye, History } from "lucide-react";

import SectionHeading from "./SectionHeading";
import { dryRunSession, historySession } from "./sessions";
import Terminal from "./Terminal";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const Flag = ({ children }: { children: ReactNode }) => (
  <code className="font-mono font-stretch-semi-condensed text-foreground text-xs">
    {children}
  </code>
);

const guarantees: {
  Icon: LucideIcon;
  title: string;
  description: ReactNode;
}[] = [
  {
    Icon: Eye,
    title: "Dry run everything",
    description: (
      <>
        Every command takes <Flag>--dry-run</Flag> and prints a unified diff of
        what it would change. Nothing is written.
      </>
    ),
  },
  {
    Icon: Copy,
    title: "Work on a copy",
    description: (
      <>
        <Flag>open --output &lt;dir&gt;</Flag> leaves your repository untouched
        and writes the opened version somewhere else.
      </>
    ),
  },
  {
    Icon: History,
    title: "Clean the past too",
    description: (
      <>
        <Flag>history</Flag> scrubs secrets from every commit, remaps author
        emails, drops paths, or squashes to one fresh commit.
      </>
    ),
  },
  {
    Icon: Archive,
    title: "Backup first",
    description:
      "Before it rewrites history, Can-Opener writes a git bundle of the original so you can always go back.",
  },
];

/**
 * Preview and history: see every change first, and clean what is already
 * committed.
 */
const Safety = () => (
  <section className="relative isolate overflow-hidden border-y bg-card py-24">
    <div aria-hidden="true" className="lid-light absolute inset-0 -z-10" />
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading title="See every change before it lands">
        Opening a repository is hard to undo once it is public, so nothing
        happens that you have not had the chance to read.
      </SectionHeading>

      <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Terminal title="~/acme/ledger" lines={dryRunSession} />
        <div className="flex min-w-0 flex-col gap-6">
          <Terminal title="~/acme/ledger" lines={historySession} />
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {guarantees.map(({ Icon, title, description }) => (
              <li key={title} className="rounded-2xl border bg-background p-5">
                <Icon aria-hidden="true" className="size-5 text-primary" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1.5 text-muted-foreground text-sm leading-relaxed">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Safety;
