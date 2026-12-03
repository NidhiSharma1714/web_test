"use client";

import { CircleCheckBig, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { budgetOptions, interestOptions } from "@/data/contact";
import { cn } from "@/lib/utils";

type Field = "name" | "email" | "company" | "phone" | "interest" | "budget" | "message" | "consent";
type Errors = Partial<Record<Field, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{7,20}$/;

function validate(v: Record<string, string | boolean>): Errors {
  const e: Errors = {};
  if (String(v.name).trim().length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(String(v.email).trim())) e.email = "Please enter a valid work email, e.g. jane@company.com.";
  if (v.phone && !PHONE_RE.test(String(v.phone))) e.phone = "Please enter a valid phone number.";
  if (!v.interest) e.interest = "Please choose what you need help with.";
  const msg = String(v.message).trim();
  if (msg.length < 20) e.message = `Tell us a little more — at least 20 characters (${msg.length}/20).`;
  if (!v.consent) e.consent = "Please agree so we can contact you about your enquiry.";
  return e;
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");

  const values = () => {
    const fd = new FormData(formRef.current!);
    return {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      interest: String(fd.get("interest") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
      consent: fd.get("consent") === "on",
    };
  };

  /** Re-validate a field on blur once the user has interacted with it. */
  const onBlur = (name: Field) => {
    if (!formRef.current) return;
    const e = validate(values());
    setErrors((prev) => ({ ...prev, [name]: e[name] }));
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    const v = values();
    const e = validate(v);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "done")
    return (
      <div role="status" className="card flex flex-col items-center p-10 text-center">
        <CircleCheckBig className="h-14 w-14 text-emerald-500" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold">Thanks — we&rsquo;ve got it.</h3>
        <p className="mt-2 max-w-md text-slate-600">A senior consultant will reply within one business day with next steps and times for your free consultation.</p>
      </div>
    );

  const props = (name: Field) => ({
    id: `cf-${name}`,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `cf-${name}-err` : undefined,
    onBlur: () => onBlur(name),
  });
  const Err = ({ name }: { name: Field }) =>
    errors[name] ? (
      <p id={`cf-${name}-err`} className="mt-1.5 text-sm text-red-600">
        {errors[name]}
      </p>
    ) : null;
  const Label = ({ name, children, required }: { name: Field; children: string; required?: boolean }) => (
    <label htmlFor={`cf-${name}`} className="text-sm font-medium text-ink">
      {children}
      {required && (
        <span className="text-red-600" aria-hidden="true">
          {" "}
          *
        </span>
      )}
    </label>
  );

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="card space-y-5 p-6 md:p-9" aria-describedby="cf-required-note">
      <p id="cf-required-note" className="text-sm text-slate-500">
        Fields marked <span className="text-red-600">*</span> are required.
      </p>
      {/* Honeypot (hidden from people and assistive tech) */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label name="name" required>
            Full name
          </Label>
          <input {...props("name")} autoComplete="name" required className={cn("input mt-1.5", errors.name && "input-error")} />
          <Err name="name" />
        </div>
        <div>
          <Label name="email" required>
            Work email
          </Label>
          <input {...props("email")} type="email" autoComplete="email" required className={cn("input mt-1.5", errors.email && "input-error")} />
          <Err name="email" />
        </div>
        <div>
          <Label name="company">Company</Label>
          <input {...props("company")} autoComplete="organization" className="input mt-1.5" />
        </div>
        <div>
          <Label name="phone">Phone</Label>
          <input {...props("phone")} type="tel" autoComplete="tel" className={cn("input mt-1.5", errors.phone && "input-error")} />
          <Err name="phone" />
        </div>
        <div>
          <Label name="interest" required>
            I need help with
          </Label>
          <select {...props("interest")} required defaultValue="" className={cn("input mt-1.5", errors.interest && "input-error")}>
            <option value="" disabled>
              Select a service
            </option>
            {interestOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <Err name="interest" />
        </div>
        <div>
          <Label name="budget">Estimated budget</Label>
          <select {...props("budget")} defaultValue="" className="input mt-1.5">
            <option value="">Prefer not to say</option>
            {budgetOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <Label name="message" required>
          Tell us about your project
        </Label>
        <textarea
          {...props("message")}
          rows={5}
          required
          placeholder="Goals, timeline, current systems — whatever helps us prepare."
          className={cn("input mt-1.5 resize-y", errors.message && "input-error")}
        />
        <Err name="message" />
      </div>
      <div>
        <label className="flex items-start gap-2.5 text-sm text-slate-600">
          <input {...props("consent")} type="checkbox" className="mt-0.5 h-4 w-4 rounded border-slate-400 accent-brand-indigo" />
          I agree that NexaVerse may contact me about this enquiry. We never share your details.
        </label>
        <Err name="consent" />
      </div>
      {status === "failed" && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          Something went wrong sending your message. Please try again or email us directly.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(99,102,241,.8)] transition hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Request my free consultation"}
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
