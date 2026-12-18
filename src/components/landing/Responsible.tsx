import { Button } from "@omnidotdev/thornberry/button";
import { ArrowRight } from "lucide-react";

import app from "@/lib/config/app.config";
import SectionHeading from "./SectionHeading";

const rules = [
  "You must have the right to study the tool you point Can-Opener at.",
  "Do not use it to bypass DRM, license checks, paywalls or access controls.",
  "Studying a live app happens logged out only.",
  "Can-Opener is not legal advice. You are responsible for how you use it and for what you publish.",
  "You accept the terms on first run, and the acceptance is recorded in every report.",
];

/**
 * Responsible use.
 */
const Responsible = () => (
  <section id="responsible-use" className="scroll-mt-20 border-t bg-card py-24">
    <div className="mx-auto max-w-3xl px-4 md:px-6">
      <SectionHeading title="Responsible use">
        Can-Opener is a tool, and the choice of what to rebuild is yours.
      </SectionHeading>

      <ul className="mt-12 flex flex-col gap-4">
        {rules.map((rule) => (
          <li
            key={rule}
            className="rounded-2xl border bg-background p-5 text-muted-foreground leading-relaxed"
          >
            {rule}
          </li>
        ))}
      </ul>

      {app.launched && (
        <div className="mt-8 flex justify-center">
          <Button size="lg" variant="outline" className="gap-2" asChild>
            <a href={app.termsUrl}>
              Read the terms <ArrowRight className="size-4" />
            </a>
          </Button>
        </div>
      )}
    </div>
  </section>
);

export default Responsible;
