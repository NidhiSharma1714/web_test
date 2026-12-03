"use client";

import { CircleCheckBig, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Newsletter sign-up. Wire `onSubmit` to your ESP (Mailchimp, HubSpot, etc.) — see README. */
export function NewsletterForm({ dark = false, className }: { dark?: boolean; className?: string }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) return setState("error");
    // TODO: POST to your newsletter provider here.
    setState("done");
  };

  if (state === "done")
    return (
      <p role="status" className={cn("flex items-center gap-2 text-sm font-medium", dark ? "text-emerald-300" : "text-emerald-700", className)}>
        <CircleCheckBig className="h-5 w-5" aria-hidden="true" /> You&rsquo;re subscribed — look out for our next issue.
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className={cn("w-full", className)}>
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div className={cn("flex gap-2 rounded-full p-1.5", dark ? "border border-white/15 bg-white/5" : "border border-slate-300 bg-white")}>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? `${id}-err` : undefined}
          className={cn(
            "min-w-0 flex-1 bg-transparent px-4 text-sm focus:outline-none",
            dark ? "text-white placeholder:text-slate-400" : "text-ink placeholder:text-slate-500",
          )}
        />
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white">
          Subscribe <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {state === "error" && (
        <p id={`${id}-err`} role="alert" className={cn("mt-2 pl-4 text-sm", dark ? "text-rose-300" : "text-red-600")}>
          Please enter a valid email address.
        </p>
      )}
    </form>
  );
}
