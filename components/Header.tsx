"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Menu, Phone, X } from "lucide-react";
import { isGroup, nav, site, telHref, type NavGroup, type NavLink } from "@/lib/site";
import SocialIcon from "./SocialIcon";

function useScrolled(offset = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return scrolled;
}

const hrefs = (item: NavGroup | NavLink): string[] =>
  isGroup(item) ? item.children.flatMap((c) => hrefs(c as NavGroup | NavLink)) : [item.href];

/* ---------- desktop dropdown ---------- */
function DesktopGroup({ item, active }: { item: NavGroup; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => { clearTimeout(timer.current); setOpen(true); }}
      onMouseLeave={() => { timer.current = setTimeout(() => setOpen(false), 150); }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`group flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-semibold uppercase tracking-wide transition
          ${active ? "text-brand-600" : "text-ink-700 hover:text-brand-600"}`}
      >
        {item.label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 transition duration-200
          ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
      >
        <ul className="min-w-60 rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl shadow-ink-900/10">
          {item.children.map((child) =>
            isGroup(child) ? (
              <li key={child.label} className="group/sub relative">
                <span className="flex cursor-default items-center justify-between gap-6 rounded-xl px-4 py-2.5 text-sm font-medium text-ink-700 transition group-hover/sub:bg-brand-50 group-hover/sub:text-brand-600">
                  {child.label}
                  <ChevronRight className="h-4 w-4" />
                </span>
                <ul className="invisible absolute left-full top-0 ml-2 min-w-60 translate-x-2 rounded-2xl border border-slate-100 bg-white p-2 opacity-0 shadow-2xl shadow-ink-900/10 transition duration-200 group-hover/sub:visible group-hover/sub:translate-x-0 group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:opacity-100">
                  {child.children.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="block rounded-xl px-4 py-2.5 text-sm text-ink-700 transition hover:bg-brand-50 hover:text-brand-600">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={child.href}>
                <Link href={child.href} className="block rounded-xl px-4 py-2.5 text-sm font-medium text-ink-700 transition hover:bg-brand-50 hover:text-brand-600">
                  {child.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </div>
    </li>
  );
}

/* ---------- mobile accordion ---------- */
function MobileGroup({ item, depth = 0 }: { item: NavGroup; depth?: number }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between py-3 text-left ${depth ? "pl-4 text-sm font-medium" : "font-semibold"} text-ink-800`}
      >
        {item.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180 text-brand-600" : ""}`} />
      </button>
      <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <ul className="overflow-hidden border-l-2 border-brand-100 pl-2">
          {item.children.map((c) =>
            isGroup(c) ? (
              <MobileGroup key={c.label} item={c as NavGroup} depth={depth + 1} />
            ) : (
              <li key={c.href}>
                <Link href={c.href} className="block py-2.5 pl-4 text-sm text-ink-500 hover:text-brand-600">
                  {c.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </div>
    </li>
  );
}

export default function Header() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [mobileOpen, setMobileOpen] = useState(false);

  // close the drawer whenever the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      {/* top info bar */}
      <div className="hidden bg-ink-900 text-xs text-slate-300 md:block">
        <div className="container-x flex h-10 items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <Link href="/blog" className="transition hover:text-white">The News</Link>
            <Link href="/blog" className="transition hover:text-white">Articles / Blogs</Link>
            <Link href="/about" className="transition hover:text-white">We Serve</Link>
            <Link href="/contact" className="transition hover:text-white">Join Us</Link>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-accent-400" />
            <span>Enquiry:</span>
            {site.phones.map((p, i) => (
              <span key={p}>
                <a href={telHref(p)} className="font-semibold text-white transition hover:text-accent-400">{p}</a>
                {i < site.phones.length - 1 && <span className="mx-1 text-slate-500">,</span>}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1">
            {site.social.slice(0, 4).map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-white/10 hover:text-accent-400">
                <SocialIcon name={s.icon} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* main nav */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-white/90 shadow-lg shadow-ink-900/5 backdrop-blur-md" : "bg-white"
        }`}
      >
        <div className={`container-x flex items-center justify-between gap-6 transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
          <Link href="/" aria-label="The Brands Door home" className="shrink-0">
            <Image
              src="/image1/BrandsDoor_logo_transparent.png"
              alt="The Brands Door"
              width={1322}
              height={356}
              priority
              className={`w-auto transition-all duration-300 ${scrolled ? "h-9" : "h-11"}`}
            />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {nav.map((item) =>
                isGroup(item) ? (
                  <DesktopGroup key={item.label} item={item} active={hrefs(item).includes(pathname)} />
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`rounded-full px-3 py-2 text-[13px] font-semibold uppercase tracking-wide transition ${
                        pathname === item.href ? "text-brand-600" : "text-ink-700 hover:text-brand-600"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              Get a Quote
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="grid h-11 w-11 place-items-center rounded-full bg-brand-50 text-brand-600 transition hover:bg-brand-100 xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div className={`fixed inset-0 z-50 xl:hidden ${mobileOpen ? "" : "pointer-events-none"}`} aria-hidden={!mobileOpen}>
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-ink-900/50 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <Image src="/image1/BrandsDoor_logo_transparent.png" alt="The Brands Door" width={1322} height={356} className="h-9 w-auto" />
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-2">
            <ul className="divide-y divide-slate-100">
              {nav.map((item) =>
                isGroup(item) ? (
                  <MobileGroup key={item.label} item={item} />
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} className={`block py-3 font-semibold ${pathname === item.href ? "text-brand-600" : "text-ink-800"}`}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="space-y-3 border-t border-slate-100 p-5">
            {site.phones.map((p) => (
              <a key={p} href={telHref(p)} className="flex items-center gap-3 text-sm font-semibold text-ink-800">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-brand-600"><Phone className="h-4 w-4" /></span>
                {p}
              </a>
            ))}
            <Link href="/contact" className="btn-primary w-full">Get a Free Quote</Link>
          </div>
        </aside>
      </div>
    </>
  );
}
