import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import { site, telHref, whatsappHref } from "@/lib/site";
import SocialIcon from "@/components/SocialIcon";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with The Brands Door — corporate office in Greater Noida West. Call +91 9818752056.",
};

export default function ContactPage() {
  const cards = [
    { Icon: Phone, title: "For sales (All India)", lines: site.phones.map((p) => ({ text: p, href: telHref(p) })) },
    { Icon: Mail, title: "Email us", lines: [{ text: site.email, href: `mailto:${site.email}` }] },
    { Icon: MapPin, title: "Corporate office", lines: [{ text: `TheBrandsDoor, ${site.address.join(", ")}` }] },
  ];

  return (
    <>
      <PageHero title="Get in touch" eyebrow="Contact us" crumb="Contact Us" />

      <section className="relative -mt-10 pb-16 sm:pb-24">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-3">
            {cards.map(({ Icon, title, lines }, i) => (
              <div key={title} style={{ transitionDelay: `${i * 80}ms` }} className="reveal group rounded-3xl bg-white p-7 shadow-xl shadow-ink-900/5 ring-1 ring-slate-100 transition hover:-translate-y-1">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white transition group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 text-sm font-semibold uppercase tracking-wider text-ink-500">{title}</h2>
                <div className="mt-2 space-y-1">
                  {lines.map((l) =>
                    "href" in l && l.href ? (
                      <a key={l.text} href={l.href} className="block font-semibold text-ink-900 transition hover:text-brand-600">{l.text}</a>
                    ) : (
                      <p key={l.text} className="font-semibold text-ink-900">{l.text}</p>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-5">
            <div className="reveal rounded-3xl bg-white p-8 shadow-xl shadow-ink-900/5 ring-1 ring-slate-100 sm:p-10 lg:col-span-3">
              <p className="eyebrow">Send a message</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Tell us about your project</h2>
              <p className="mt-2 text-sm text-ink-500">Fill in the form and our team will get back to you soon.</p>
              <div className="mt-8"><QuoteForm subject="Contact page" /></div>
            </div>
            <div className="reveal flex flex-col gap-6 lg:col-span-2">
              <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-100">
                <iframe
                  title="The Brands Door office location"
                  src="https://www.google.com/maps?q=Rise+Shoplex+Techzone+4+Greater+Noida+West&output=embed"
                  className="h-80 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={whatsappHref("Hi The Brands Door, I'd like to discuss a project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-3xl bg-[#25D366] p-6 text-white shadow-lg shadow-[#25D366]/30 transition hover:-translate-y-1"
              >
                <SocialIcon name="whatsapp" className="h-10 w-10" />
                <span>
                  <span className="block text-lg font-semibold">Chat on WhatsApp</span>
                  <span className="text-sm text-white/85">Quick replies during business hours</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
