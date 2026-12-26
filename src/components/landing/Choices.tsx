import SectionHeading from "./SectionHeading";

const stacks = [
  {
    title: "Mirror",
    description:
      "The default. Can Opener detects the original's stack and builds in the closest match.",
  },
  {
    title: "Pick a profile",
    description: "Choose TypeScript, Rust, Python or Go.",
  },
  {
    title: "Describe your own",
    description: "Say in plain words what you want it built with.",
  },
];

const models = [
  {
    title: "Your own keys",
    description: "Use the model provider you already pay for.",
  },
  {
    title: "Synapse",
    href: "https://synapse.omni.dev",
    description:
      "Omni's AI gateway. Route your own provider keys through it, or pay as you go with prepaid credits on Synapse Pro or Team.",
  },
  {
    title: "A local endpoint",
    description: "Any OpenAI-compatible server running on your machine.",
  },
];

const Column = ({
  heading,
  items,
}: {
  heading: string;
  items: { title: string; href?: string; description: string }[];
}) => (
  <div className="flex flex-col gap-4">
    <h3 className="font-semibold text-xl">{heading}</h3>
    <ul className="flex flex-col gap-4">
      {items.map(({ title, href, description }) => (
        <li key={title} className="rounded-2xl border bg-card p-5">
          <h4 className="font-semibold">
            {href ? (
              <a
                href={href}
                className="underline decoration-primary underline-offset-4 hover:text-primary"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h4>
          <p className="mt-1.5 text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </li>
      ))}
    </ul>
  </div>
);

/**
 * Stack and model choices.
 */
const Choices = () => (
  <section id="choices" className="scroll-mt-20 py-24">
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <SectionHeading title="Your stack, your models">
        You pick what the rebuild is written in and which models do the work.
      </SectionHeading>

      <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2">
        <Column heading="Stack" items={stacks} />
        <Column heading="Models" items={models} />
      </div>
    </div>
  </section>
);

export default Choices;
