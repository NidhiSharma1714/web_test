import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/caseStudies";
import { cn } from "@/lib/utils";

/** Card visual uses a gradient + pattern placeholder. Swap for a project screenshot (see README). */
export function CaseStudyCard({ cs, className }: { cs: CaseStudy; className?: string }) {
  return (
    <article className={cn("card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-lift", className)}>
      <div className={cn("relative h-48 overflow-hidden bg-gradient-to-br", cs.gradient)}>
        <div className="grid-bg absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/20 blur-2xl transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
        <div className="absolute left-5 top-5 flex gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">{cs.category}</span>
          <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-medium text-white backdrop-blur">{cs.industry}</span>
        </div>
        <p className="absolute bottom-5 left-5 font-display text-4xl font-bold text-white drop-shadow">{cs.metrics[0].value}</p>
        <p className="absolute bottom-6 right-5 text-right text-xs font-medium text-white/90">{cs.metrics[0].label}</p>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{cs.client}</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug">
          <Link href={`/case-studies/${cs.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {cs.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{cs.summary}</p>
        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
          {cs.metrics.slice(1, 3).map((m) => (
            <div key={m.label}>
              <dt className="text-xs text-slate-500">{m.label}</dt>
              <dd className="font-display text-lg font-bold text-ink">{m.value}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-indigo">
          Read case study <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
