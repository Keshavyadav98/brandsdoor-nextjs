import { Lock, Phone } from "lucide-react";
import { site, telHref } from "@/lib/site";
import QuoteForm from "./QuoteForm";

export default function QuoteSection({ subject, service }: { subject?: string; service?: string }) {
  return (
    <section className="bg-mist py-16 sm:py-20">
      <div className="container-x">
        <div className="reveal grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-ink-900/5 lg:grid-cols-5">
          <div className="relative bg-gradient-to-br from-brand-600 to-brand-700 p-8 text-white sm:p-10 lg:col-span-2">
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full border-[30px] border-white/10" />
            <p className="text-xs font-bold uppercase tracking-[.2em] text-accent-300">Request a quote</p>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">Let&apos;s talk about your project</h2>
            <p className="mt-4 flex gap-2 text-sm text-white/80">
              <Lock className="mt-0.5 h-4 w-4 shrink-0" />
              Your details are kept strictly confidential as per our company privacy policy.
            </p>
            <div className="mt-8 space-y-3">
              <p className="text-sm text-white/80">For business enquiries call us:</p>
              {site.phones.map((p) => (
                <a key={p} href={telHref(p)} className="flex items-center gap-3 font-semibold transition hover:text-accent-300">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15"><Phone className="h-4 w-4" /></span>
                  {p}
                </a>
              ))}
            </div>
          </div>
          <div className="p-8 sm:p-10 lg:col-span-3">
            <QuoteForm subject={subject} service={service} />
          </div>
        </div>
      </div>
    </section>
  );
}
