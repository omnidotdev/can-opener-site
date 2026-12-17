import { SiGithub as GithubIcon } from "@icons-pack/react-simple-icons";
import { Button } from "@omnidotdev/thornberry/button";
import { ArrowRight } from "lucide-react";

import CanMark from "@/components/brand/CanMark";
import app from "@/lib/config/app.config";

/**
 * Closing call to action.
 */
const Cta = () => (
  <section className="relative isolate overflow-hidden py-24">
    <div aria-hidden="true" className="lid-light absolute inset-0 -z-10" />
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 text-center">
      <CanMark className="size-16 text-foreground" />
      <h2 className="font-bold text-3xl tracking-tight md:text-4xl">
        Open your first repository
      </h2>
      <p className="text-lg text-muted-foreground leading-relaxed">
        Start with a check. It reads, scores, and changes nothing.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button size="lg" className="gap-2" asChild>
          <a href={app.docsUrl}>
            Read the docs <ArrowRight className="size-4" />
          </a>
        </Button>
        <Button size="lg" variant="outline" className="gap-2" asChild>
          <a href={app.repoUrl} target="_blank" rel="noopener noreferrer">
            <GithubIcon className="size-4" /> View on GitHub
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default Cta;
