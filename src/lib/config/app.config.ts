/**
 * Application configuration.
 */
const app = {
  // Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`)
  productId: "can-opener",
  name: "Can-Opener",
  // Catalog symbol mirrors the omni-api catalog SSOT
  icon: "🥫",
  tagline: "Pop the lid on closed source",
  description:
    "Can-Opener is a CLI that turns a closed-source repository into one that is ready to publish: secrets scrubbed from the code and its history, a license on every file, and the community files an open project needs.",
  url: "https://can-opener.omni.dev",
  docsUrl: "https://docs.omni.dev/products/can-opener",
  repoUrl: "https://github.com/omnidotdev/can-opener",
  releasesUrl: "https://github.com/omnidotdev/can-opener/releases/latest",
  socials: {
    discord: "https://discord.gg/omnidotdev",
    threads: "https://www.threads.com/@omnidotdev",
    x: "https://x.com/omnidotdev",
  },
  organization: {
    name: "Omni",
    url: "https://omni.dev",
  },
  // Browser chrome color: the dark tinplate canvas (`--tin-1000`)
  themeColor: "#0b0d10",
};

export default app;
