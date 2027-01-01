import { SiGithub as GithubIcon } from "@icons-pack/react-simple-icons";
import { Button } from "@omnidotdev/thornberry/button";
import { ArrowRight } from "lucide-react";

import app from "@/lib/config/app.config";
import CopyButton from "./CopyButton";
import RimGauge from "./RimGauge";
import { rebuildSession } from "./sessions";
import Terminal from "./Terminal";

const INSTALL_COMMANDS = [
  "cargo install can-opener",
  "brew install omnidotdev/tap/can-opener",
];

/**
 * Hero: the promise, a plain description, the license switch, install commands, the rim gauge,
 * and a sample run.
 */
const Hero = () => (
  <section className="relative isolate overflow-hidden">
    <div aria-hidden="true" className="lid-light absolute inset-0 -z-10" />

    <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pt-16 pb-20 md:px-6 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28">
      <div className="flex min-w-0 flex-col items-start gap-6 lg:col-span-7">
        <h1 className="font-extrabold text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl">
          <span className="block">Open source</span>
          <span className="block text-primary">anything.</span>
        </h1>

        <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
          Point it at an app, even a closed-source one. Can Opener studies what
          it does, then rebuilds it from scratch, with its own code, under the
          license you choose.
        </p>

        <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground">
            Already open source?
          </span>{" "}
          Rebuild it the same way to get a version under a different license.
        </p>

        {app.launched ? (
          <>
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

            <div className="flex w-full max-w-full flex-col gap-2 sm:w-auto">
              {INSTALL_COMMANDS.map((command) => (
                <div
                  key={command}
                  className="flex max-w-full items-center gap-2 rounded-xl border border-tin-800 bg-tin-950 py-1 pr-1 pl-4 font-mono font-stretch-semi-condensed text-tin-100 text-xs sm:text-sm"
                >
                  <span aria-hidden="true" className="select-none text-lid-400">
                    $
                  </span>
                  <span className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap">
                    {command}
                  </span>
                  <CopyButton value={command} label={`Copy: ${command}`} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="rounded-xl border border-tin-800 bg-tin-950 px-4 py-3 font-mono text-sm text-tin-100">
            Available {app.launchDate}
          </p>
        )}
      </div>

      <RimGauge className="max-w-md lg:col-span-5" />

      <div className="relative mx-auto w-full min-w-0 max-w-4xl lg:col-span-12">
        <Terminal title="~/projects" lines={rebuildSession} animate />
        <p className="mt-3 text-center text-muted-foreground text-xs">
          A sample run. The target and its names are made up.
        </p>
      </div>
    </div>
  </section>
);

export default Hero;
