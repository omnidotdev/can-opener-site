import app from "@/lib/config/app.config";
import AuditExcerpt from "./AuditExcerpt";
import SectionHeading from "./SectionHeading";

const outputs = [
  {
    title: "The app",
    description: "A working reimplementation you can run and change.",
  },
  {
    title: "The spec",
    description: "The filtered behavior spec the app was built from.",
  },
  {
    title: "Parity tests",
    description:
      "Scenarios that check how the rebuild behaves (for web apps, against the original too), with a count of how many behaviors match.",
  },
  {
    title: "A data importer",
    description:
      "Brings your data across from the original's export, checked against a sample.",
  },
  {
    title: "A provenance report",
    description:
      "Every input that crossed the wall, the models used, and the audit results. You sign it.",
  },
  {
    title: "License files",
    description:
      "A LICENSE for the license you chose, a NOTICE, and a README that states the app is an independent reimplementation.",
  },
];

/**
 * What a run produces.
 */
const Output = () => (
  <section id="output" className="scroll-mt-20 border-t bg-card py-24">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading title="What you get">
        A finished repository, with the evidence for how it was made.
      </SectionHeading>

      <ul className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {outputs.map(({ title, description }) => (
          <li key={title} className="rounded-2xl border bg-background p-6">
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {description}
            </p>
          </li>
        ))}
      </ul>

      <div
        id="not-a-copy"
        className="mt-24 grid scroll-mt-20 grid-cols-1 items-start gap-10 lg:grid-cols-12"
      >
        <div className="flex flex-col gap-4 lg:col-span-4 lg:pt-6">
          <h3 className="font-bold text-2xl tracking-tight md:text-3xl">
            How do I know it isn't a copy?
          </h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            The agent that writes the code never sees the original. Then an
            audit with no AI compares the rebuild with everything that was
            studied: code, text, images and names. Too close, and the run stops.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Every result goes into a report you read and sign. It is strong
            evidence, not a guarantee.{" "}
            <a
              href={`${app.docsUrl}/audit-and-provenance#how-do-i-know-it-isnt-a-copy`}
              className="text-foreground underline underline-offset-4"
            >
              See what it can and can't prove
            </a>
          </p>
        </div>
        <AuditExcerpt className="min-w-0 lg:col-span-8" />
      </div>

      <p className="mt-16 text-center text-muted-foreground text-sm">
        Can Opener works best on small and medium tools. A rebuild from a folder
        of material can only be as complete as what you put in it.
      </p>
    </div>
  </section>
);

export default Output;
