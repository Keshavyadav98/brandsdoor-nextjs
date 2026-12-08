import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { displayTitle, getPage, getPageHtml, pages } from "@/lib/pages";
import { serviceForSlug } from "@/lib/enquiry";

// unknown slugs fall through to notFound() below
export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return {
    title: { absolute: page.title || displayTitle(page) },
    description: page.description || undefined,
    alternates: { canonical: `/${slug}` },
  };
}

export default async function LegacyPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  const html = await getPageHtml(slug);
  const title = displayTitle(page);

  return (
    <>
      <PageHero title={title} eyebrow="The Brands Door" />
      <section className="py-14 sm:py-20">
        <div className="container-x">
          {/* content migrated from the legacy static site; it is first-party, trusted HTML */}
          <article className="legacy-content reveal mx-auto max-w-5xl" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </section>
      <QuoteSection subject={title} service={serviceForSlug(slug)} />
    </>
  );
}
