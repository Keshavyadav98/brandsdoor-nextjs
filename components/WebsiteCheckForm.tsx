"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, Globe, LoaderCircle, Phone } from "lucide-react";
import { whatsappHref } from "@/lib/site";
import { sendEnquiry } from "@/lib/enquiry";

// Free website check-up: the request goes to the CRM as a "Website Audit" lead, so the team can call back.
export default function WebsiteCheckForm() {
  const [url, setUrl] = useState("");
  const [phone, setPhone] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const site = url.trim();
    if (!/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(site)) {
      setError("Please enter a valid website, e.g. yourbusiness.com");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter your 10-digit mobile number so we can share the report");
      return;
    }
    setError("");
    setStatus("sending");
    const ok = await sendEnquiry({
      name: "Website check-up request", phone, website: site, service: "Website Audit",
      message: `Free website check-up for ${site}`, company_url: trap,
    });
    setStatus(ok ? "sent" : "failed");
  };

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-white p-6 text-center shadow-2xl shadow-ink-900/10 sm:p-8">
        <CircleCheck className="mx-auto h-12 w-12 text-emerald-500" />
        <h3 className="mt-3 text-xl font-semibold">Request received!</h3>
        <p className="mt-2 text-sm text-ink-500">We&apos;ll check {url.trim()} and call you on {phone} with the findings.</p>
      </div>
    );
  }

  const fieldBox = (bad: boolean) =>
    `flex items-center gap-3 rounded-2xl border bg-mist px-4 transition focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/15 ${bad ? "border-brand-500" : "border-slate-200"}`;

  return (
    <form noValidate onSubmit={submit} className="rounded-3xl bg-white p-6 shadow-2xl shadow-ink-900/10 sm:p-8">
      <p className="eyebrow">Free website check-up</p>
      <h3 className="mt-2 text-xl font-semibold">How is your website performing?</h3>
      <label htmlFor="site-url" className="sr-only">Your website URL</label>
      <div className={`mt-5 ${fieldBox(!!error && error.includes("website"))}`}>
        <Globe className="h-5 w-5 shrink-0 text-ink-500" />
        <input
          id="site-url"
          type="url"
          inputMode="url"
          placeholder="Enter your URL here"
          value={url}
          onChange={(e) => { setUrl(e.target.value); if (error) setError(""); }}
          className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-slate-400"
        />
      </div>
      <label htmlFor="site-phone" className="sr-only">Your mobile number</label>
      <div className={`mt-3 ${fieldBox(!!error && error.includes("mobile"))}`}>
        <Phone className="h-5 w-5 shrink-0 text-ink-500" />
        <input
          id="site-phone"
          type="tel"
          autoComplete="tel"
          placeholder="Your mobile number"
          value={phone}
          onChange={(e) => { setPhone(e.target.value); if (error) setError(""); }}
          className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-slate-400"
        />
      </div>
      {/* honeypot: hidden from people, bots fill it in */}
      <input aria-hidden="true" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {error && <p className="mt-2 text-xs font-medium text-brand-600">{error}</p>}
      {status === "failed" && (
        <p className="mt-2 text-xs font-medium text-brand-600">
          Couldn&apos;t send right now.{" "}
          <a className="underline" target="_blank" rel="noopener noreferrer" href={whatsappHref(`Hi, I'd like a free website check-up for: ${url.trim()} (mobile ${phone})`)}>
            Ask on WhatsApp instead
          </a>
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn-primary group mt-4 w-full disabled:opacity-70">
        {status === "sending" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
        {status === "sending" ? "Sending…" : "Let us grow your business"}
        {status !== "sending" && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
      </button>
    </form>
  );
}
