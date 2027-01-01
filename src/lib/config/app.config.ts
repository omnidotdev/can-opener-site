/**
 * Application configuration.
 */
const app = {
  // Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`)
  // `bun brand:sync` pulls this product's logo kit into `public/brand`
  productId: "can-opener",
  name: "Can Opener",
  // Catalog symbol mirrors the omni-api catalog SSOT
  icon: "🥫",
  tagline: "Turn closed source into open source",
  description:
    "Can Opener studies what an app does, then rebuilds it from scratch with its own code, under the license you choose. It works on closed-source apps and on open-source projects whose license you want to change.",
  url: "https://canopener.omni.dev",
  // Before the CLI, docs, repo, and terms are public (launch 2027-01-01), hide
  // links to them and show the launch date instead of install commands
  launched: false,
  launchDate: "January 1, 2027",
  docsUrl: "https://docs.omni.dev/products/can-opener",
  repoUrl: "https://github.com/omnidotdev/can-opener",
  termsUrl: "https://omni.dev/legal/can-opener",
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
