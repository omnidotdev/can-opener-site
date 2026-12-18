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
      "Scenarios that check the rebuild against the original, with a count of how many behaviors match.",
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

      <p className="mt-8 text-center text-muted-foreground text-sm">
        Can-Opener works best on small and medium tools. It handles source
        repositories and web apps you are logged out of.
      </p>
    </div>
  </section>
);

export default Output;
