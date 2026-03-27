import type { KnipConfig } from "knip";

/**
 * Knip configuration.
 * @see https://knip.dev/overview/configuration
 */
const knipConfig: KnipConfig = {
  entry: [
    "src/routes/**/*.{ts,tsx}",
    "src/router.tsx",
  ],
  project: ["src/**/*.{ts,tsx,css}"],
  ignoreExportsUsedInFile: true,
  ignore: [
    "**/*.gen.*",
    "**/generated/**",
    "src/test/**",
    "src/__tests__/**",
    "**/*.test.{ts,tsx}",
  ],
  ignoreDependencies: [
    "@changesets/changelog-github",
    "@changesets/cli",
  ],
  tags: ["-knipignore"],
};

export default knipConfig;
