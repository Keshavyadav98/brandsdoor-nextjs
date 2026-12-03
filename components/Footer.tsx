import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site, telHref } from "@/lib/site";
import SocialIcon from "./SocialIcon";
import Year from "./Year";

const quickLinks = [
  { label: "Who We Are", href: "/about" },
  { label: "Our Certificates", href: "/certificates" },
  { label: "Article / Blog", href: "/blog" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Contact Us", href: "/contact" },
];

const services = [
  { label: "Website Design", href: "/website-designing" },
  { label: "SEO Services", href: "/seo" },
  { label: "Social Media Marketing", href: "/social-media-marketing" },
  { label: "Google Ads", href: "/google-ads" },
  { label: "Mobile Applications", href: "/mobile-application" },
  { label: "Bulk SMS", href: "/bulk-sms" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-slate-400">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-600/10 blur-3xl" />
      <div className="container-x relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image src="/image1/BrandsDoor_logo_transparent.png" alt="The Brands Door" width={1322} height={356} className="h-12 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            The Brands Door now has a position of created provision and is perfectly prepared to adjust to the new
            improvements that are being offered each day.
          </p>
          <div className="mt-6 flex gap-2">
            {site.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-slate-300 transition hover:-translate-y-1 hover:bg-brand-600 hover:text-white"
              >
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition hover:text-accent-400">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition hover:text-accent-400">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Find Us</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              <span>
                <span className="font-semibold text-white">TheBrandsDoor</span>
                <br />
                {site.address.join(", ")}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              <span className="flex flex-col">
                {site.phones.map((p) => (
                  <a key={p} href={telHref(p)} className="transition hover:text-accent-400">{p}</a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              <a href={`mailto:${site.email}`} className="transition hover:text-accent-400">{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>© <Year /> {site.legalName}. All rights reserved.</p>
          <p>{site.web}</p>
        </div>
      </div>
    </footer>
  );
}
