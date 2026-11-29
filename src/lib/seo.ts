import type { Tool } from "@/lib/tools";

export const SITE_URL = "https://skycally.com";
export const OG_IMAGE = "https://skycally.com/og-image.png";

/** Tools that have their own social-share image at public/og-<slug>.png (1200x630).
 *  Add a slug here after uploading its image; every other page keeps the default. */
export const TOOL_OG_SLUGS = new Set<string>([
  "element-mixer",
  "image-animator",
  "role-spinner",
  "hand-gesture",
  "truth-or-dare",
  "word-processor",
  "image-upscaler",
  "object-detection",
  "image-to-sketch",
  "ick-test",
  "pinball",
]);

function defaultOgImage(path: string): string {
  const m = /^\/tools\/([^/]+)\/?$/.exec(path);
  return m && TOOL_OG_SLUGS.has(m[1]) ? `${SITE_URL}/og-${m[1]}.png` : OG_IMAGE;
}

const truncate = (s: string, n: number) => (s.length <= n ? s : s.slice(0, n - 1).trimEnd() + "…");

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  /** Exactly one og:type per page — "website" by default, "article" for blog posts. */
  ogType?: string;
  /** Set true to emit "noindex, nofollow" instead of "index, follow" — for
   *  soft-launched or intentionally unfinished pages that shouldn't be
   *  crawled/ranked yet (e.g. tools awaiting a paid data source). */
  noIndex?: boolean;
}

export function buildPageMeta({
  title,
  description,
  path,
  ogImage,
  ogType = "website",
  noIndex = false,
}: PageMetaInput) {
  ogImage = ogImage ?? defaultOgImage(path);
  const url = SITE_URL + (path === "/" ? "" : path);
  const t = truncate(title, 60);
  const d = truncate(description, 160);
  return {
    meta: [
      // Primary
      { title: t },
      { name: "description", content: d },
      { name: "robots", content: noIndex ? "noindex, nofollow" : "index, follow" },
      // Open Graph
      { property: "og:title", content: t },
      { property: "og:description", content: d },
      { property: "og:url", content: url },
      { property: "og:type", content: ogType },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: t },
      { property: "og:site_name", content: "Skycally" },
      // Twitter / X — use summary_large_image consistently
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@skycally" },
      { name: "twitter:title", content: t },
      { name: "twitter:description", content: d },
      { name: "twitter:image", content: ogImage },
      { name: "twitter:image:alt", content: t },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function buildToolMeta(tool: Tool) {
  // Unique title per tool — avoids duplicate title warnings
  const title = tool.seoTitle ?? `Free ${tool.name} Online — No Signup | Skycally`;
  // Unique description per tool using tool.description (already unique per tool)
  const description = tool.seoDescription ?? truncate(`${tool.description} Free, private, works in your browser.`, 160);
  // Hidden tools (e.g. awaiting a paid data source) are noindexed automatically
  // so Google stops sending impressions to a page that isn't really launched.
  const base = buildPageMeta({ title, description, path: tool.path, noIndex: tool.hidden });
  return {
    ...base,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": tool.schemaType ?? "SoftwareApplication",
          name: tool.name,
          applicationCategory: tool.schemaCategory ?? "WebApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          url: `${SITE_URL}${tool.path}`,
          description: tool.description,
          featureList: tool.featureList ?? ["No signup required", "Runs in your browser", "Free to use"],
        }),
      },
    ],
  };
}

export function buildPageMeta_with_schema({
  title,
  description,
  path,
  ogImage,
  ogType,
  schema,
}: PageMetaInput & { schema?: object }) {
  const base = buildPageMeta({ title, description, path, ogImage, ogType });
  if (!schema) return base;
  return {
    ...base,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schema),
      },
    ],
  };
}

export function toolBySlug(slug: string, tools: Tool[]): Tool {
  const t = tools.find((x) => x.slug === slug);
  if (!t) throw new Error(`Unknown tool slug: ${slug}`);
  return t;
}
