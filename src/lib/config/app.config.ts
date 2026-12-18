/**
 * Application configuration.
 */
const app = {
  // Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`)
  // `bun brand:sync` pulls this product's logo kit into `public/brand`
  productId: "can-opener",
  name: "Can-Opener",
  // Catalog symbol mirrors the omni-api catalog SSOT
  icon: "🥫",
  tagline: "Rebuild the tools you use as software you own",
  description:
    "Can-Opener rebuilds a tool as an independent, open-source reimplementation under the license you choose, through a clean-room process that ends in a provenance report you can check.",
  url: "https://can-opener.omni.dev",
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
