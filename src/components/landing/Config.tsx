import SectionHeading from "./SectionHeading";

const configExample = `[license]
spdx = "Apache-2.0"
holder = "Acme Corp"
headers = true

[sanitize]
internal_domains = ["corp.acme.com"]
patterns = ["ACME_[A-Z0-9]{32}"]
exclude_paths = ["fixtures/"]

[redact]
markers = ["@proprietary"]
exclude_dirs = ["src/internal/"]

[community]
contact = "oss@acme.dev"

[history]
clean_secrets = true
author_map = { "@corp.acme.com" = "@acme.dev" }
fresh = false

[check]
min_score = 80`;

const redactExample = `// src/billing/price.ts: the block goes, the file stays
export function price(plan: Plan) {
  // @proprietary-start
  if (plan.enterprise) return customRate(plan);
  // @proprietary-end
  return plan.listPrice;
}

// src/billing/partners.ts: the whole file goes
// @proprietary
export const PARTNER_DISCOUNT = 0.2;`;

const CodePanel = ({ title, code }: { title: string; code: string }) => (
  <figure className="min-w-0 overflow-hidden rounded-2xl border bg-card">
    <figcaption className="border-b px-4 py-2.5 font-mono font-stretch-semi-condensed text-muted-foreground text-xs">
      {title}
    </figcaption>
    <pre className="overflow-x-auto p-4 font-mono font-stretch-semi-condensed text-xs leading-relaxed sm:p-5 sm:text-sm">
      <code>{code}</code>
    </pre>
  </figure>
);

/**
 * Config: one declarative file for repeatable runs, and inline markers.
 */
const Config = () => (
  <section id="config" className="scroll-mt-20 py-24">
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 md:px-6 lg:grid-cols-12 lg:gap-10">
      <div className="flex min-w-0 flex-col gap-8 lg:col-span-5">
        <SectionHeading title="One file, repeatable runs" align="left">
          Settings live in{" "}
          <code className="font-mono font-stretch-semi-condensed text-base text-foreground">
            .can-opener.toml
          </code>{" "}
          at the root of the repository, so the next run does the same thing as
          the last. Run{" "}
          <code className="font-mono font-stretch-semi-condensed text-base text-foreground">
            can-opener init
          </code>{" "}
          to generate one from what it detects.
        </SectionHeading>

        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-xl">Mark what stays private</h3>
          <p className="text-muted-foreground leading-relaxed">
            Wrap a block in start and end markers, or put{" "}
            <code className="font-mono font-stretch-semi-condensed text-foreground text-sm">
              @proprietary
            </code>{" "}
            in a comment to drop the whole file, and{" "}
            <code className="font-mono font-stretch-semi-condensed text-foreground text-sm">
              redact
            </code>{" "}
            strips it from the opened code.
          </p>
        </div>

        <CodePanel title="src/billing" code={redactExample} />
      </div>

      <div className="min-w-0 lg:col-span-7">
        <CodePanel title=".can-opener.toml" code={configExample} />
      </div>
    </div>
  </section>
);

export default Config;
