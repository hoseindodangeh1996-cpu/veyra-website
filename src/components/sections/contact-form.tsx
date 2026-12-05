"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { validateInquiry, type InquiryErrors } from "@/lib/inquiry";

type Labels = {
  name: string; email: string; company: string; companyOptional: string; service: string; servicePlaceholder: string;
  serviceOther: string; description: string; descriptionPlaceholder: string; language: string; submit: string; sending: string;
  errors: { name: string; email: string; service: string; description: string; generic: string };
  success: string; notConfigured: string;
};

export function ContactForm({
  labels,
  services,
  languages,
  defaultLanguage,
}: {
  labels: Labels;
  services: { value: string; label: string }[];
  languages: { value: string; label: string }[];
  defaultLanguage: string;
}) {
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [delivered, setDelivered] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const errs = validateInquiry(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("sending");
    // Static preview (e.g. GitHub Pages) has no server: show the honest "not delivered" result.
    if (process.env.NEXT_PUBLIC_STATIC_DEMO === "true") {
      setDelivered(false);
      setStatus("done");
      form.reset();
      return;
    }
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error("failed");
      setDelivered(Boolean(json.delivered));
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field = "w-full border-b border-line/20 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-paper/30 focus:border-signal aria-[invalid=true]:border-red-400";
  const label = "block text-xs uppercase tracking-[0.14em] text-paper/55";
  const err = (k: keyof InquiryErrors) =>
    errors[k] ? <p id={`${k}-error`} className="mt-2 text-sm text-red-400">{labels.errors[k]}</p> : null;

  if (status === "done") {
    return (
      <div role="status" className="border border-line/15 p-8">
        <CheckCircle2 className="size-8 text-signal" aria-hidden />
        <p className="mt-4 font-display text-2xl">{labels.success}</p>
        {!delivered && (
          <p className="mt-4 flex gap-2 text-sm text-paper/65">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden /> {labels.notConfigured}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>{labels.name} *</label>
        <input id="name" name="name" autoComplete="name" required className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="email" className={label}>{labels.email} *</label>
        <input id="email" name="email" type="email" autoComplete="email" required dir="ltr" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="company" className={label}>{labels.company} <span className="normal-case tracking-normal text-paper/35">({labels.companyOptional})</span></label>
        <input id="company" name="company" autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="service" className={label}>{labels.service} *</label>
        <select id="service" name="service" required defaultValue="" className={`${field} [&>option]:bg-ink`} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined}>
          <option value="" disabled>{labels.servicePlaceholder}</option>
          {services.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          <option value="other">{labels.serviceOther}</option>
        </select>
        {err("service")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="description" className={label}>{labels.description} *</label>
        <textarea id="description" name="description" rows={5} required placeholder={labels.descriptionPlaceholder} className={`${field} resize-y`} aria-invalid={!!errors.description} aria-describedby={errors.description ? "description-error" : undefined} />
        {err("description")}
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={label}>{labels.language}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {languages.map((l) => (
            <label key={l.value} className="cursor-pointer">
              <input type="radio" name="language" value={l.value} defaultChecked={l.value === defaultLanguage} className="peer sr-only" />
              <span className="inline-block border border-line/20 px-4 py-2 text-sm transition-colors peer-checked:border-signal peer-checked:bg-signal peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-signal">
                {l.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="group inline-flex items-center gap-3 bg-signal px-7 py-4 font-medium text-ink transition-colors hover:bg-paper disabled:opacity-60">
          {status === "sending" ? labels.sending : labels.submit}
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" aria-hidden />
        </button>
        {status === "error" && <p role="alert" className="mt-4 text-sm text-red-400">{labels.errors.generic}</p>}
      </div>
    </form>
  );
}
