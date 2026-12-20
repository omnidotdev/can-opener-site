import BeforeAfter from "./BeforeAfter";
import SectionHeading from "./SectionHeading";

const stages = [
  {
    name: "Scout",
    description:
      "Looks for an existing open alternative first. If the target is open source, you see the project and its forks and confirm a second time.",
  },
  {
    name: "Study",
    description:
      "An agent studies how the original behaves, from a local clone or a live app you are not logged in to, and writes a raw behavior spec.",
  },
  {
    name: "Filter",
    description:
      "A separate agent rewrites the spec so no code, copied text, names or assets carry over. Automated leak checks gate it, and doubtful items go to you.",
  },
  {
    name: "Build",
    description:
      "A fresh agent builds the app from the filtered spec alone, in a sandbox that sees only the spec and can reach only package registries.",
  },
  {
    name: "Verify",
    description:
      "Parity scenarios run against the rebuild, and against the original for web targets. A data importer is checked against a sample export.",
  },
  {
    name: "Audit",
    description:
      "Clone detection, text overlap, image hashes, and name and dependency checks run on the result. You sign the provenance report.",
  },
];

/**
 * How it works: the six stages of a rebuild.
 */
const HowItWorks = () => (
  <section id="how-it-works" className="scroll-mt-20 border-t bg-card py-24">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading title="Six stages, one command">
        <code className="font-mono font-stretch-semi-condensed text-base text-foreground">
          can open
        </code>{" "}
        runs them in order. Each stage writes to its own folder, so a run can
        pick up where it stopped.
      </SectionHeading>

      <ol className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {stages.map((stage, i) => (
          <li key={stage.name} className="flex flex-col gap-3 bg-card p-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-full border-2 border-primary font-mono text-primary text-xs"
              >
                {i + 1}
              </span>
              <h3 className="font-semibold text-lg">{stage.name}</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {stage.description}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-24 flex flex-col gap-4">
        <h3 className="font-bold text-2xl tracking-tight md:text-3xl">
          The same behavior, its own code
        </h3>
        <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
          For a web app, Verify plays the same scenarios against the original
          and the rebuild and counts the behaviors that match. The rebuild is
          written from the filtered spec alone, in its own code and its own
          words.
        </p>
      </div>

      <BeforeAfter className="mt-10" />
    </div>
  </section>
);

export default HowItWorks;
