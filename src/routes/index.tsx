import { createFileRoute } from "@tanstack/react-router";

import Config from "@/components/landing/Config";
import Cta from "@/components/landing/Cta";
import Hero from "@/components/landing/Hero";
import Install from "@/components/landing/Install";
import Pipeline from "@/components/landing/Pipeline";
import Readiness from "@/components/landing/Readiness";
import Safety from "@/components/landing/Safety";
import app from "@/lib/config/app.config";
import createMetaTags from "@/lib/util/createMetaTags";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: createMetaTags({
      title: app.tagline,
      description: app.description,
      keywords:
        "open source, foss, cli, rust, secret scanning, git history, spdx, license headers, community files, readiness score, can-opener",
    }),
  }),
  component: Home,
});

/**
 * Home page.
 */
function Home() {
  return (
    <>
      <Hero />
      <Pipeline />
      <Readiness />
      <Safety />
      <Config />
      <Install />
      <Cta />
    </>
  );
}
