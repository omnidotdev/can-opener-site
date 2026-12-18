import type { TermLine } from "./Terminal";

/**
 * Terminal session for the hero. The target, names and numbers are fictional.
 * TODO: replace this transcript with real output from the self-rebuild run
 * before launch
 */

const stage = (name: string, detail: string): TermLine => ({
  type: "out",
  parts: [
    ["pass", "✓ "],
    ["plain", name.padEnd(8)],
    ["muted", detail],
  ],
});

export const rebuildSession: TermLine[] = [
  {
    type: "cmd",
    text: "can-opener rebuild https://notes.example.com --name jotter",
  },
  stage("Scout", "no open alternative found"),
  stage("Study", "14 screens, 9 flows, 22 API shapes"),
  stage("Filter", "spec rewritten, 2 items reviewed by you"),
  stage("Build", "TypeScript, built from the spec only"),
  stage("Verify", "parity run against both apps"),
  stage("Audit", "no overlap found"),
  { type: "gap" },
  {
    type: "out",
    parts: [
      ["plain", "Parity  "],
      ["pass", "18 of 21 checked behaviors match the original"],
    ],
  },
  {
    type: "out",
    parts: [
      ["plain", "Audit   "],
      ["pass", "passed"],
    ],
  },
  {
    type: "out",
    parts: [
      ["plain", "Output  "],
      ["muted", ".can-opener/runs/20270101-090000-ab12/build"],
    ],
  },
  {
    type: "out",
    parts: [
      ["plain", "Report  "],
      ["muted", ".can-opener/runs/20270101-090000-ab12/audit/REPORT.md"],
    ],
  },
];
