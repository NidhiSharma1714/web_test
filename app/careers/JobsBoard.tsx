"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, CircleCheckBig, MapPin, Search, X } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { jobDepartments, jobs, type Job } from "@/data/careers";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { cn } from "@/lib/utils";

export function JobsBoard() {
  const [dept, setDept] = useState<(typeof jobDepartments)[number]>("All");
  const [q, setQ] = useState("");
  const [applying, setApplying] = useState<Job | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeModal = useCallback(() => {
    setApplying(null);
    lastTrigger.current?.focus();
  }, []);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return jobs.filter((j) => (dept === "All" || j.department === dept) && (!s || `${j.title} ${j.location} ${j.summary}`.toLowerCase().includes(s)));
  }, [dept, q]);

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs label="Filter jobs by department" options={jobDepartments} value={dept} onChange={setDept} />
        <div className="relative w-full lg:w-72">
          <label htmlFor="job-search" className="sr-only">
            Search roles or locations
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input id="job-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Role or location…" className="input rounded-full pl-11" />
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-500" aria-live="polite">
        {list.length} open {list.length === 1 ? "role" : "roles"}
      </p>
      <ul className="mt-6 space-y-4">
        {list.map((j) => (
          <li key={j.id} className="card group flex flex-col gap-5 p-6 transition hover:-translate-y-0.5 hover:shadow-lift md:flex-row md:items-center md:justify-between md:p-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-brand-indigo/10 px-2.5 py-1 text-brand-indigo">{j.department}</span>
                <span className={cn("rounded-full px-2.5 py-1", j.type === "Contract" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800")}>{j.type}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold">{j.title}</h3>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">{j.summary}</p>
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> {j.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4" aria-hidden="true" /> {j.experience}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setApplying(j);
              }}
              className="shrink-0 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5"
            >
              Apply now<span className="sr-only"> for {j.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {list.length === 0 && (
        <p className="card mt-4 p-10 text-center text-slate-600">
          No roles match right now. Send a general application to <a className="font-semibold text-brand-indigo" href="mailto:careers@nexaverse.example">careers@nexaverse.example</a>.
        </p>
      )}
      <ApplyModal job={applying} onClose={closeModal} />
    </>
  );
}

type Errors = Partial<Record<"name" | "email" | "link" | "resume" | "consent", string>>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MB = 5;

function ApplyModal({ job, onClose }: { job: Job | null; onClose: () => void }) {
  const id = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!job) return;
    setErrors({});
    setDone(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const els = dialogRef.current.querySelectorAll<HTMLElement>("input, textarea, button, a[href]");
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [job, onClose]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next: Errors = {};
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const link = String(fd.get("link") ?? "").trim();
    const resume = fd.get("resume") as File | null;
    if (name.length < 2) next.name = "Please enter your full name.";
    if (!EMAIL_RE.test(email)) next.email = "Please enter a valid email address.";
    if (link && !/^https?:\/\/\S+\.\S+/.test(link)) next.link = "Links should start with https://";
    if (!resume || resume.size === 0) next.resume = "Please attach your CV.";
    else if (!/\.(pdf|docx?)$/i.test(resume.name)) next.resume = "CV must be a PDF or Word document.";
    else if (resume.size > MAX_MB * 1024 * 1024) next.resume = `CV must be smaller than ${MAX_MB} MB.`;
    if (!fd.get("consent")) next.consent = "Please confirm you agree to our privacy notice.";
    setErrors(next);
    if (Object.keys(next).length) {
      const firstKey = Object.keys(next)[0];
      dialogRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }
    setSubmitting(true);
    // TODO: send FormData to your ATS (Greenhouse, Lever, Workable…) — see README.
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    setDone(true);
  };

  const field = (name: keyof Errors) => ({
    name,
    id: `${id}-${name}`,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${id}-${name}-err` : undefined,
  });
  const err = (name: keyof Errors) =>
    errors[name] && (
      <p id={`${id}-${name}-err`} className="mt-1.5 text-sm text-red-600">
        {errors[name]}
      </p>
    );

  return (
    <AnimatePresence>
      {job && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <motion.div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8"
          >
            <button type="button" onClick={onClose} aria-label="Close application form" className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-ink">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {done ? (
              <div className="py-8 text-center" role="status">
                <CircleCheckBig className="mx-auto h-14 w-14 text-emerald-500" aria-hidden="true" />
                <h2 id={`${id}-title`} className="mt-4 text-2xl font-bold">
                  Application received
                </h2>
                <p className="mt-2 text-slate-600">Thanks for applying for {job.title}. A recruiter will be in touch within five business days.</p>
                <button type="button" onClick={onClose} className="mt-6 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white">
                  Close
                </button>
              </div>
            ) : (
              <>
                <p className="text-sm font-semibold text-brand-indigo">{job.department} · {job.location}</p>
                <h2 id={`${id}-title`} className="mt-1 pr-8 text-2xl font-bold">
                  Apply: {job.title}
                </h2>
                <form onSubmit={submit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label htmlFor={`${id}-name`} className="text-sm font-medium text-ink">
                      Full name <span className="text-red-600">*</span>
                    </label>
                    <input {...field("name")} autoComplete="name" className={cn("input mt-1.5", errors.name && "input-error")} />
                    {err("name")}
                  </div>
                  <div>
                    <label htmlFor={`${id}-email`} className="text-sm font-medium text-ink">
                      Email <span className="text-red-600">*</span>
                    </label>
                    <input {...field("email")} type="email" autoComplete="email" className={cn("input mt-1.5", errors.email && "input-error")} />
                    {err("email")}
                  </div>
                  <div>
                    <label htmlFor={`${id}-link`} className="text-sm font-medium text-ink">
                      LinkedIn or portfolio URL
                    </label>
                    <input {...field("link")} type="url" placeholder="https://" className={cn("input mt-1.5", errors.link && "input-error")} />
                    {err("link")}
                  </div>
                  <div>
                    <label htmlFor={`${id}-resume`} className="text-sm font-medium text-ink">
                      CV (PDF or Word, max {MAX_MB} MB) <span className="text-red-600">*</span>
                    </label>
                    <input
                      {...field("resume")}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className={cn("input mt-1.5 file:mr-3 file:rounded-full file:border-0 file:bg-brand-indigo/10 file:px-3 file:py-1 file:text-sm file:font-semibold file:text-brand-indigo", errors.resume && "input-error")}
                    />
                    {err("resume")}
                  </div>
                  <div>
                    <label htmlFor={`${id}-note`} className="text-sm font-medium text-ink">
                      Anything you&rsquo;d like us to know?
                    </label>
                    <textarea id={`${id}-note`} name="note" rows={3} className="input mt-1.5" />
                  </div>
                  <div>
                    <label className="flex items-start gap-2.5 text-sm text-slate-600">
                      <input {...field("consent")} type="checkbox" className="mt-0.5 h-4 w-4 rounded border-slate-400 accent-brand-indigo" />
                      I agree to NexaVerse storing my details for recruitment purposes.
                    </label>
                    {err("consent")}
                  </div>
                  <button type="submit" disabled={submitting} className="w-full rounded-full bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-md disabled:opacity-60">
                    {submitting ? "Sending…" : "Submit application"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
