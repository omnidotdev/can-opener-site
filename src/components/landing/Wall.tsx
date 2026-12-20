import SectionHeading from "./SectionHeading";
import WallDiagram from "./WallDiagram";

const safeguards = [
  {
    title: "A sandbox for the build",
    description:
      "The builder runs in a container that mounts only the spec. The network allows package registries and the model endpoint, nothing else.",
  },
  {
    title: "Leak checks that gate the spec",
    description:
      "Deterministic checks look for code, copied text and names in the filtered spec. A spec that fails does not reach the builder.",
  },
  {
    title: "Human review",
    description:
      "Anything the filter is unsure about is flagged for you to decide before the build starts.",
  },
];

/**
 * The wall: what crosses between study and build, and what never does.
 */
const Wall = () => (
  <section id="the-wall" className="relative isolate scroll-mt-20 py-24">
    <div aria-hidden="true" className="lid-light absolute inset-0 -z-10" />
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading title="The wall between studying and building">
        The agent that studies the original never builds, and the agent that
        builds never sees the original. Only the filtered spec passes between
        them.
      </SectionHeading>

      <WallDiagram className="mt-16" />

      <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {safeguards.map(({ title, description }) => (
          <li key={title} className="rounded-2xl border bg-card p-6">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Wall;
