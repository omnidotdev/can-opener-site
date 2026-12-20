import { describe, expect, it } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

/**
 * Every mention of another Omni product in the site's copy links to that
 * product, so a component that names one must also carry its URL
 */
const PRODUCTS = [
  "Synapse",
  "Fractal",
  "Herald",
  "Signet",
  "Keystone",
  "Folio",
  "Gatekeeper",
  "Runa",
];

const SRC = join(import.meta.dir, "..");

const tsxFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return tsxFiles(path);
    return entry.name.endsWith(".tsx") ? [path] : [];
  });

describe("product mentions", () => {
  for (const file of tsxFiles(SRC)) {
    const source = readFileSync(file, "utf8");

    for (const product of PRODUCTS) {
      if (!new RegExp(`\\b${product}\\b`).test(source)) continue;

      it(`${relative(SRC, file)} links ${product}`, () => {
        expect(source).toContain(`https://${product.toLowerCase()}.omni.dev`);
      });
    }
  }
});
