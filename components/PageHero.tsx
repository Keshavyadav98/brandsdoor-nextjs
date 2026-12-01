import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHero({ title, eyebrow, crumb }: { title: string; eyebrow?: string; crumb?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink-900">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-accent-400/20 blur-3xl" />
      <div className="container-x relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-400">
          <Link href="/" className="transition hover:text-white">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-200">{crumb ?? title}</span>
        </nav>
        {eyebrow && <p className="eyebrow mt-6 !text-accent-400">{eyebrow}</p>}
        <h1 className="mt-3 max-w-4xl text-3xl font-bold capitalize leading-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
