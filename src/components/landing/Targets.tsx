import BeforeAfter from "./BeforeAfter";
import SectionHeading from "./SectionHeading";

const targets = [
  {
    title: "A web app",
    example: "can open https://notes.example.com",
    description:
      "Give it the address. Can Opener studies the public pages like a first-time visitor, logged out.",
  },
  {
    title: "An open-source project",
    example: "can open https://github.com/acme/widget",
    description:
      "Give it the repository. You get new code with the same features, under a license that suits you better.",
  },
  {
    title: "Any other software",
    example: "can open ./acme-draw-material",
    description:
      "Desktop, mobile, or anything else without public source. Give it a folder of screenshots, help pages and notes on how the app works.",
  },
];

/**
 * What Can Opener can rebuild, and what comes out the other side.
 */
const Targets = () => (
  <section id="what-you-can-open" className="scroll-mt-20 border-t py-24">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading title="Open almost anything">
        Closed or open, the result is a new project you can read, change, host
        and share.
      </SectionHeading>

      <ul className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        {targets.map(({ title, example, description }) => (
          <li
            key={title}
            className="flex min-w-0 flex-col gap-3 rounded-2xl border bg-card p-6"
          >
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {description}
            </p>
            <code className="mt-auto break-words pt-3 font-mono font-stretch-semi-condensed text-primary text-xs">
              {example}
            </code>
          </li>
        ))}
      </ul>

      <div className="mt-24 flex flex-col gap-4">
        <h3 className="font-bold text-2xl tracking-tight md:text-3xl">
          It works the same, and the code is new
        </h3>
        <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
          For a web app, Can Opener plays the same steps in the original and the
          rebuild and counts what matches.
        </p>
      </div>

      <BeforeAfter className="mt-10" />
    </div>
  </section>
);

export default Targets;
