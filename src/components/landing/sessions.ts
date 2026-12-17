import type { TermLine, Tone } from "./Terminal";

/**
 * Terminal sessions captured from the real CLI, run against one fictional
 * private repository (Acme's `ledger` service) so the page tells one story
 */

const item = (
  passed: boolean,
  label: string,
  points: string,
  summary: string,
): TermLine => ({
  type: "out",
  parts: [
    [passed ? "pass" : "fail", passed ? "  ✓ " : "  ✗ "],
    ["plain", label.padEnd(28)],
    ["dim", ` ${points.padStart(5)}  `],
    ["muted", summary],
  ],
});

const detail = (text: string): TermLine => ({
  type: "out",
  parts: [["dim", `      ${text}`]],
});

const step = (name: string): TermLine => ({
  type: "out",
  parts: [
    ["pass", "▸ "],
    ["plain", name],
  ],
});

const note = (text: string, tone: Tone = "muted"): TermLine => ({
  type: "out",
  parts: [[tone, `  ${text}`]],
});

export const checkSession: TermLine[] = [
  { type: "cmd", text: "can-opener check" },
  {
    type: "out",
    parts: [
      ["plain", "can-opener check "],
      ["dim", "· ledger"],
    ],
  },
  { type: "gap" },
  item(false, "No secrets in files", "0/30", "1 found"),
  detail("src/billing/stripe.ts:3  stripe-key  sk_l…(28 chars)"),
  item(false, "No secrets in past commits", "0/15", "1 found"),
  detail("deploy/aws.ts:1  aws-access-key-id  AKIA…(20 chars)"),
  item(true, "No env files committed", "10/10", "none"),
  item(true, "License file", "10/10", "MIT (LICENSE)"),
  item(false, "SPDX headers", "0/5", "0/2 source files"),
  item(false, "Community files", "3/10", "1/3 ready"),
  item(true, "README", "5/5", "present"),
  item(true, "CI workflows", "5/5", "present"),
  item(false, "No proprietary code", "0/5", "2 marked"),
  item(true, "No internal domains", "5/5", "none found"),
  { type: "gap" },
  {
    type: "out",
    parts: [
      ["plain", "  Readiness score: "],
      ["fail", "38/100"],
      ["muted", "  (minimum 80)"],
    ],
  },
];

export const dryRunSession: TermLine[] = [
  { type: "cmd", text: "can-opener open --dry-run" },
  step("redact"),
  note("stripped 1 block from src/billing/stripe.ts"),
  step("sanitize"),
  note("redacted 1 secret across 1 file"),
  step("license"),
  note("added or updated SPDX headers in 2 files"),
  step("community"),
  note("wrote CODE_OF_CONDUCT.md, SECURITY.md, issue templates"),
  step("ci"),
  note("wrote .github/workflows/can-opener.yml (readiness gate)"),
  { type: "gap" },
  { type: "out", parts: [["plain", "--- a/src/billing/stripe.ts"]] },
  { type: "out", parts: [["plain", "+++ b/src/billing/stripe.ts"]] },
  { type: "out", parts: [["dim", "@@ -1,8 +1,8 @@"]] },
  {
    type: "out",
    parts: [["add", "+// SPDX-FileCopyrightText: 2026 Acme Labs"]],
  },
  { type: "out", parts: [["add", "+// SPDX-License-Identifier: MIT"]] },
  { type: "out", parts: [["muted", ' import Stripe from "stripe";']] },
  { type: "out", parts: [["del", '-const key = "sk_l…(28 chars)";']] },
  { type: "out", parts: [["add", '+const key = "REDACTED";']] },
  { type: "out", parts: [["del", "-// @proprietary-start"]] },
  {
    type: "out",
    parts: [["del", "-export const enterpriseDiscount = 0.18;"]],
  },
  { type: "out", parts: [["del", "-// @proprietary-end"]] },
  { type: "gap" },
  {
    type: "out",
    parts: [
      ["muted", "6 created, 2 modified, 1 deleted (dry run, nothing written)"],
    ],
  },
];

export const historySession: TermLine[] = [
  { type: "cmd", text: "can-opener history --dry-run" },
  step("history (preview)"),
  note("would scrub 1 secret from past versions of 1 file"),
  detail("deploy/aws.ts:1  aws-access-key-id  AKIA…(20 chars)"),
  note("would replace 1 internal domain reference in past versions of 1 file"),
  note("would remap Dana Reyes <dana@corp.acme.com>"),
  note("         to Dana Reyes <dana@acme.dev>"),
  note("2 commits would be rewritten"),
];
