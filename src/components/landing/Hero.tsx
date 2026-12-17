import { SiGithub as GithubIcon } from "@icons-pack/react-simple-icons";
import { Button } from "@omnidotdev/thornberry/button";
import { ArrowRight } from "lucide-react";

import app from "@/lib/config/app.config";
import CopyButton from "./CopyButton";
import RimRings from "./RimRings";
import { checkSession } from "./sessions";
import Terminal from "./Terminal";

const QUICK_INSTALL = "brew install omnidotdev/tap/can-opener";

/**
 * Hero: the tagline, a plain description, and a live `check` run.
 */
const Hero = () => (
  <section className="relative isolate overflow-hidden">
    <div aria-hidden="true" className="lid-light absolute inset-0 -z-10" />

    <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pt-16 pb-20 md:px-6 md:pt-24 lg:grid-cols-12 lg:gap-10 lg:pb-28">
      <div className="flex min-w-0 flex-col items-start gap-6 lg:col-span-6">
        <h1 className="font-extrabold text-4xl leading-none tracking-tight sm:text-6xl">
          <span className="block">Pop the lid on</span>
          <span className="block text-primary">closed source.</span>
        </h1>

        <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
          Can-Opener is a CLI that gets a private repository ready to publish in
          one command: secrets scrubbed from the code and its history, a license
          on every file, and the community files an open project needs.
        </p>

        <div className="flex flex-wrap gap-3">
          <Button size="lg" className="gap-2" asChild>
            <a href={app.docsUrl}>
              Get started <ArrowRight className="size-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="gap-2" asChild>
            <a href={app.repoUrl} target="_blank" rel="noopener noreferrer">
              <GithubIcon className="size-4" /> GitHub
            </a>
          </Button>
        </div>

        <div className="flex max-w-full flex-col gap-2">
          <div className="flex max-w-full items-center gap-2 rounded-xl border border-tin-800 bg-tin-950 py-1 pr-1 pl-4 font-mono font-stretch-semi-condensed text-tin-100 text-xs sm:text-sm">
            <span aria-hidden="true" className="select-none text-lid-400">
              $
            </span>
            <span className="min-w-0 overflow-x-auto whitespace-nowrap">
              {QUICK_INSTALL}
            </span>
            <CopyButton value={QUICK_INSTALL} label="Copy install command" />
          </div>
          <a
            href="#install"
            className="text-muted-foreground text-sm underline-offset-4 hover:text-foreground hover:underline"
          >
            Or install with Cargo, the AUR, or a release binary
          </a>
        </div>
      </div>

      <div className="relative min-w-0 lg:col-span-6">
        <RimRings className="absolute top-1/2 left-1/2 -z-10 hidden w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 text-primary/15 lg:block" />
        <Terminal title="~/acme/ledger" lines={checkSession} animate />
        <p className="mt-3 text-center text-muted-foreground text-xs">
          Real output, run against a sample repository.
        </p>
      </div>
    </div>
  </section>
);

export default Hero;
