"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, LoaderCircle, MessageCircle, Send } from "lucide-react";
import { whatsappHref } from "@/lib/site";
import { sendEnquiry, services } from "@/lib/enquiry";

type Fields = { name: string; email: string; phone: string; service: string; message: string; company_url: string };
type Status = "idle" | "sending" | "sent" | "failed";

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email";
  if (!/^[+\d][\d\s-]{8,15}$/.test(f.phone.trim()) || f.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a valid 10-digit mobile number";
  return e;
}

const whatsappText = (f: Fields, subject?: string) =>
  [
    `New enquiry${subject ? ` — ${subject}` : ""}`,
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    `Mobile: ${f.phone}`,
    f.service && `Service: ${f.service}`,
    f.message && `Message: ${f.message}`,
  ]
    .filter(Boolean)
    .join("\n");

/**
 * Lead form. The enquiry goes straight to the Brandsdoor CRM as a new lead.
 * If that fails, the visitor can still send it on WhatsApp.
 */
export default function QuoteForm({ subject, service, compact = false }: { subject?: string; service?: string; compact?: boolean }) {
  const empty: Fields = { name: "", email: "", phone: "", service: service || "", message: "", company_url: "" };
  const [f, setF] = useState<Fields>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const errors = validate(f);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF((p) => ({ ...p, [k]: e.target.value }));
  const blur = (k: keyof Fields) => () => setTouched((t) => ({ ...t, [k]: true }));
  const err = (k: keyof Fields) => touched[k] && errors[k];

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true });
    if (Object.keys(errors).length || status === "sending") return;
    setStatus("sending");
    const ok = await sendEnquiry({
      name: f.name, phone: f.phone, email: f.email, service: f.service || undefined,
      message: [subject && subject !== f.service ? `(${subject})` : "", f.message].filter(Boolean).join(" "),
      company_url: f.company_url,
    });
    setStatus(ok ? "sent" : "failed");
  };

  const reset = () => {
    setF(empty);
    setTouched({});
    setStatus("idle");
  };

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-10 text-center">
        <CircleCheck className="h-14 w-14 text-emerald-500" />
        <h3 className="mt-4 text-xl font-semibold">Thank you, {f.name.split(" ")[0]}!</h3>
        <p className="mt-2 max-w-sm text-sm text-ink-500">
          We have received your enquiry. Our team will call you on {f.phone} shortly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={whatsappHref(whatsappText(f, subject))} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
          <button type="button" onClick={reset} className="btn-outline">
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-4">
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        {(
          [
            ["name", "Your name*", "text", "name"],
            ["email", "Email address*", "email", "email"],
            ["phone", "Mobile number*", "tel", "tel"],
          ] as const
        ).map(([k, ph, type, ac]) => (
          <div key={k}>
            <label className="sr-only" htmlFor={`q-${k}`}>{ph}</label>
            <input
              id={`q-${k}`}
              type={type}
              autoComplete={ac}
              placeholder={ph}
              value={f[k]}
              onChange={set(k)}
              onBlur={blur(k)}
              aria-invalid={!!err(k)}
              className={`field ${err(k) ? "field-error" : ""}`}
            />
            {err(k) && <p className="mt-1.5 text-xs font-medium text-brand-600">{errors[k]}</p>}
          </div>
        ))}
        <div>
          <label className="sr-only" htmlFor="q-service">Service you need</label>
          <select id="q-service" value={f.service} onChange={set("service")} className={`field ${f.service ? "" : "text-slate-400"}`}>
            <option value="">Service you need</option>
            {services.map((s) => <option key={s} value={s} className="text-ink-800">{s}</option>)}
          </select>
        </div>
      </div>
      {/* honeypot: hidden from people, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="q-company-url">Company URL</label>
        <input id="q-company-url" tabIndex={-1} autoComplete="off" value={f.company_url} onChange={set("company_url")} />
      </div>
      <div>
        <label className="sr-only" htmlFor="q-message">Message</label>
        <textarea
          id="q-message"
          rows={compact ? 3 : 4}
          placeholder="Tell us about your project…"
          value={f.message}
          onChange={set("message")}
          className="field resize-none"
        />
      </div>
      {status === "failed" && (
        <p className="rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-700">
          We couldn&apos;t send your enquiry just now.{" "}
          <a href={whatsappHref(whatsappText(f, subject))} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            Send it on WhatsApp instead
          </a>{" "}
          or try again.
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-70 sm:w-auto">
        {status === "sending" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {status === "sending" ? "Sending…" : "Submit Enquiry"}
      </button>
    </form>
  );
}
