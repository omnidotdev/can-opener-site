import SectionHeading from "./SectionHeading";

interface Step {
  name: string;
  /** Whether the step also runs on its own as `can-opener <name>` */
  subcommand: boolean;
  description: string;
}

const steps: Step[] = [
  {
    name: "redact",
    subcommand: true,
    description:
      "Removes files marked @proprietary and strips @proprietary-start to -end blocks.",
  },
  {
    name: "sanitize",
    subcommand: true,
    description:
      "Redacts secrets in place, turns .env into .env.example, and replaces internal domains.",
  },
  {
    name: "license",
    subcommand: true,
    description:
      "Adds an SPDX license file and a license header to every source file.",
  },
  {
    name: "community",
    subcommand: true,
    description:
      "Writes CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, and issue and pull request templates.",
  },
  {
    name: "readme",
    subcommand: true,
    description: "Scaffolds a README from the project's manifest.",
  },
  {
    name: "ci",
    subcommand: true,
    description:
      "Adds GitHub Actions workflows for the detected stack, plus a readiness gate.",
  },
  {
    name: "commit",
    subcommand: false,
    description: "Records the changes so far as one commit you can review.",
  },
  {
    name: "history",
    subcommand: true,
    description:
      "Rewrites git history to scrub secrets, remap authors, and drop paths, after taking a backup.",
  },
];

/**
 * How it works: the `open` pipeline, step by step around the rim.
 */
const Pipeline = () => (
  <section id="pipeline" className="scroll-mt-20 border-t bg-card py-24">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading title="One command, eight steps">
        <code className="font-mono font-stretch-semi-condensed text-base text-foreground">
          can-opener open
        </code>{" "}
        runs the whole pipeline in order. Each step also runs on its own, and
        every one of them takes{" "}
        <code className="font-mono font-stretch-semi-condensed text-base text-foreground">
          --dry-run
        </code>
        .
      </SectionHeading>

      <ol className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.name} className="flex flex-col gap-3 bg-card p-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-full border-2 border-primary font-mono text-primary text-xs"
              >
                {i + 1}
              </span>
              <span className="font-mono font-semibold font-stretch-semi-condensed text-sm">
                {step.subcommand ? (
                  <>
                    <span className="text-muted-foreground">can-opener </span>
                    {step.name}
                  </>
                ) : (
                  step.name
                )}
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-6 text-center text-muted-foreground text-sm">
        Want a fresh start instead? History can also be squashed to a single new
        commit.
      </p>
    </div>
  </section>
);

export default Pipeline;
