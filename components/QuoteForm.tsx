"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, Send } from "lucide-react";
import { whatsappHref } from "@/lib/site";

type Fields = { name: string; email: string; phone: string; message: string };
const empty: Fields = { name: "", email: "", phone: "", message: "" };

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email";
  if (!/^[+\d][\d\s-]{8,14}$/.test(f.phone.trim())) e.phone = "Please enter a valid mobile number";
  return e;
}

/**
 * Lead form. There is no backend, so on submit it opens WhatsApp with the
 * enquiry pre-filled — the business receives it directly.
 */
export default function QuoteForm({ subject, compact = false }: { subject?: string; compact?: boolean }) {
  const [f, setF] = useState<Fields>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [sent, setSent] = useState(false);
  const errors = validate(f);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF((p) => ({ ...p, [k]: e.target.value }));
  const blur = (k: keyof Fields) => () => setTouched((t) => ({ ...t, [k]: true }));
  const err = (k: keyof Fields) => touched[k] && errors[k];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true });
    if (Object.keys(errors).length) return;
    const text = [
      `New enquiry${subject ? ` — ${subject}` : ""}`,
      `Name: ${f.name}`,
      `Email: ${f.email}`,
      `Mobile: ${f.phone}`,
      f.message && `Message: ${f.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
    setSent(true);
    setF(empty);
    setTouched({});
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-10 text-center">
        <CircleCheck className="h-14 w-14 text-emerald-500" />
        <h3 className="mt-4 text-xl font-semibold">Thanks — almost done!</h3>
        <p className="mt-2 max-w-sm text-sm text-ink-500">
          We opened WhatsApp with your details filled in. Press send there and our team will reach you soon.
        </p>
        <button type="button" onClick={() => setSent(false)} className="btn-outline mt-6">
          Send another enquiry
        </button>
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
          <div key={k} className={k === "phone" && !compact ? "sm:col-span-2" : ""}>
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
      <button type="submit" className="btn-primary w-full sm:w-auto">
        <Send className="h-4 w-4" /> Submit Enquiry
      </button>
    </form>
  );
}
