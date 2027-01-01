import { createFileRoute } from "@tanstack/react-router";

import Choices from "@/components/landing/Choices";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Output from "@/components/landing/Output";
import Responsible from "@/components/landing/Responsible";
import Targets from "@/components/landing/Targets";
import Wall from "@/components/landing/Wall";
import app from "@/lib/config/app.config";
import createMetaTags from "@/lib/util/createMetaTags";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: createMetaTags({
      title: app.tagline,
      description: app.description,
      keywords:
        "closed source to open source, change license, open source alternative, foss, self-hosting, clean room, reimplementation, cli, rust, can-opener",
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
      <Targets />
      <HowItWorks />
      <Wall />
      <Output />
      <Choices />
      <Responsible />
    </>
  );
}
