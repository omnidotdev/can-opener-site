import { describe, expect, test } from "bun:test";

import createMetaTags from "./createMetaTags";

type MetaTag = ReturnType<typeof createMetaTags>[number];

const contentOf = (tags: MetaTag[], key: string) =>
  tags.find(
    (tag) =>
      ("name" in tag && tag.name === key) ||
      ("property" in tag && tag.property === key),
  )?.content;

describe("createMetaTags", () => {
  test("uses the app identity when given nothing", () => {
    const tags = createMetaTags();

    expect(tags[0]).toEqual({ title: "Can-Opener" });
    expect(contentOf(tags, "description")).toBe(
      "Rebuild the tools you use as software you own",
    );
    expect(contentOf(tags, "og:url")).toBe("https://can-opener.omni.dev");
    expect(contentOf(tags, "keywords")).toBeUndefined();
  });

  test("suffixes a page title with the app name everywhere it appears", () => {
    const tags = createMetaTags({ title: "Pricing" });

    expect(tags[0]).toEqual({ title: "Pricing | Can-Opener" });
    expect(contentOf(tags, "og:title")).toBe("Pricing | Can-Opener");
    expect(contentOf(tags, "twitter:title")).toBe("Pricing | Can-Opener");
  });

  test("prefers page-specific values over the defaults", () => {
    const tags = createMetaTags({
      description: "Page description",
      url: "https://can-opener.omni.dev/page",
      image: "https://example.com/share.png",
      keywords: "a,b",
    });

    expect(contentOf(tags, "og:description")).toBe("Page description");
    expect(contentOf(tags, "twitter:url")).toBe(
      "https://can-opener.omni.dev/page",
    );
    expect(contentOf(tags, "og:image")).toBe("https://example.com/share.png");
    expect(contentOf(tags, "keywords")).toBe("a,b");
  });

  test("points the default share image at an absolute production URL", () => {
    const image = contentOf(createMetaTags(), "og:image");

    expect(image?.startsWith("https://can-opener.omni.dev/")).toBe(true);
    expect(contentOf(createMetaTags(), "twitter:image")).toBe(image);
  });
});
