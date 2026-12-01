"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Globe } from "lucide-react";
import { whatsappHref } from "@/lib/site";

export default function WebsiteCheckForm() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = url.trim();
    if (!/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(value)) {
      setError("Please enter a valid website, e.g. yourbusiness.com");
      return;
    }
    setError("");
    window.open(
      whatsappHref(`Hi, I'd like a free website check-up for: ${value}`),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <form noValidate onSubmit={submit} className="rounded-3xl bg-white p-6 shadow-2xl shadow-ink-900/10 sm:p-8">
      <p className="eyebrow">Free website check-up</p>
      <h3 className="mt-2 text-xl font-semibold">How is your website performing?</h3>
      <label htmlFor="site-url" className="sr-only">Your website URL</label>
      <div className={`mt-5 flex items-center gap-3 rounded-2xl border bg-mist px-4 transition focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/15 ${error ? "border-brand-500" : "border-slate-200"}`}>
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
      {error && <p className="mt-2 text-xs font-medium text-brand-600">{error}</p>}
      <button type="submit" className="btn-primary group mt-4 w-full">
        Let us grow your business
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}
