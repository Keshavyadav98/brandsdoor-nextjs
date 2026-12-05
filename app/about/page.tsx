import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, Leaf, ShieldCheck, Sparkles, Target } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About Us — Who We Are",
  description: "The essence of The Brands Door is to thrive together in business with our clients.",
};

const values = [
  { Icon: Sparkles, title: "Inviting Style", text: "We believe every function deserves a well-designed form. Our products offer a style that is personal, approachable, and satisfying — fitting perfectly into your life." },
  { Icon: ShieldCheck, title: "Built to Last", text: "From the materials we use to the care we put into building them, our products are made to stand the test of time. It's a quality you can depend on today and be confident in for a lifetime." },
  { Icon: Gem, title: "Superior Performance", text: "The Brands Door Group has set and reset the standard for products that work and wow. We build worry-free performance into every product we make." },
  { Icon: Target, title: "Purposeful Function", text: "Our products are designed to make life healthier, safer, easier, and more beautiful while contributing to the sustainable development of society." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="Who We Are" eyebrow="About us" />

      <section className="py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow">The Brands Door</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Thriving together in business with our clients</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-ink-500">
              <p>
                The essence of The Brands Door is to thrive together in business with our clients. We are a trustworthy
                vendor for a vast number of clients, and we ensure our clients get what they want. We work closely with a
                range of clients from different sectors and regions across the nation.
              </p>
              <p>
                We have certified experts and employ advanced technologies to deliver top-notch digital commerce
                solutions. We help businesses find suitable candidates and workforce who can be an asset to the company,
                and we build state-of-the-art web design &amp; development to empower you to grow with flawless ease.
              </p>
              <p>
                It doesn&apos;t matter whether you are a startup with a small project or an enterprise needing an agile
                development team.
              </p>
            </div>
            <Link href="/contact" className="btn-primary mt-8">Work with us <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="reveal overflow-hidden rounded-3xl bg-mist shadow-xl">
            <Image
              src="/image/brandsdoor-digital-marketing-solutions.png"
              alt="BrandsDoor digital marketing agency – SEO, Google Ads, Meta Ads, web design, video, content and branding services"
              width={1672}
              height={941}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="eyebrow">What we stand for</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">The Brands Door Group unique values</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map(({ Icon, title, text }, i) => (
              <div key={title} style={{ transitionDelay: `${i * 80}ms` }} className="reveal group rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <div className="reveal flex flex-col items-center gap-8 rounded-3xl border border-emerald-100 bg-emerald-50/50 p-8 sm:flex-row sm:p-12">
            <span className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
              <Leaf className="h-12 w-12" />
            </span>
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-bold">Green Innovation</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink-500">
                New products and technologies which provide customer and business value but significantly decrease
                environmental impacts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
