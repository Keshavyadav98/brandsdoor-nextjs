import fs from "node:fs/promises";
import path from "node:path";
import manifest from "@/content/pages.json";

export type LegacyPage = {
  slug: string;
  legacy: string;
  title: string;
  description: string;
  heading: string;
  quote: boolean;
};

export const pages = manifest as LegacyPage[];

export const getPage = (slug: string) => pages.find((p) => p.slug === slug);

/** HTML body of a page migrated from the old static site (see scripts/migrate.js). */
export async function getPageHtml(slug: string) {
  "use cache";
  return fs.readFile(path.join(process.cwd(), "content", "pages", `${slug}.html`), "utf8");
}

const titleCase = (s: string) =>
  s.toLowerCase().replace(/(^|\s|-)\S/g, (m) => m.toUpperCase());

export const displayTitle = (p: LegacyPage) => {
  const t = p.heading || p.title || p.slug.replace(/-/g, " ");
  return t === t.toUpperCase() ? titleCase(t) : t;
};
