import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Clock, Layers, Quote } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { GradientOrbs } from "@/components/ui/NeuralNetwork";
import { Reveal } from "@/components/ui/Reveal";
import { CaseStudyCard } from "@/components/sections/CaseStudyCard";
import { ButtonLink } from "@/components/ui/Button";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  return buildMetadata({ title: `${cs.title} — ${cs.client}`, description: cs.summary, path: `/case-studies/${cs.slug}` });
}

/** Detail template — every case study in data/caseStudies.ts renders through this page. */
export default async function CaseStudyDetail({ params }: Props) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();
  const related = caseStudies.filter((c) => c.slug !== cs.slug && (c.category === cs.category || c.industry === cs.industry)).slice(0, 3);

  return (
    <>
      <section className="section-dark pb-16 pt-36 md:pt-44">
        <GradientOrbs />
        <div className="container relative">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All case studies
          </Link>
          <Reveal>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="eyebrow">{cs.category}</span>
              <span className="eyebrow">{cs.industry}</span>
            </div>
            <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl">{cs.title}</h1>
            <p className="mt-5 max-w-3xl text-lg text-slate-300">{cs.summary}</p>
            <p className="mt-6 flex flex-wrap gap-6 text-sm text-slate-400">
              <span>
                Client: <strong className="text-white">{cs.client}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" /> {cs.duration}
              </span>
            </p>
          </Reveal>
          <dl className="mt-12 grid gap-4 sm:grid-cols-3">
            {cs.metrics.map((m) => (
              <div key={m.label} className="glass flex flex-col-reverse rounded-3xl p-6">
                <dt className="mt-1 text-sm text-slate-400">{m.label}</dt>
                <dd className="font-display text-4xl font-bold text-gradient">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-14">
            <Reveal>
              <h2 className="text-2xl font-bold sm:text-3xl">The challenge</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{cs.challenge}</p>
            </Reveal>
            <Reveal>
              <h2 className="text-2xl font-bold sm:text-3xl">Our solution</h2>
              <ul className="mt-6 space-y-4">
                {cs.solution.map((s) => (
                  <li key={s} className="flex gap-3 text-slate-700">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <h2 className="text-2xl font-bold sm:text-3xl">The results</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                {cs.results.map((r) => (
                  <li key={r} className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm font-medium text-emerald-900">
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>
            {cs.quote && (
              <Reveal>
                <figure className="relative rounded-3xl bg-navy-950 p-8 text-white md:p-10">
                  <Quote className="h-8 w-8 text-brand-cyan" aria-hidden="true" />
                  <blockquote className="mt-4 font-display text-2xl leading-snug">&ldquo;{cs.quote.text}&rdquo;</blockquote>
                  <figcaption className="mt-6 text-sm text-slate-400">
                    <strong className="text-white">{cs.quote.name}</strong>, {cs.quote.role}, {cs.client}
                  </figcaption>
                </figure>
              </Reveal>
            )}
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="card p-7">
              <h2 className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-slate-500">
                <Layers className="h-4 w-4" aria-hidden="true" /> Technology stack
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cs.stack.map((t) => (
                  <li key={t} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-2xl bg-brand-gradient p-6 text-white">
                <p className="font-display text-lg font-semibold">Facing a similar challenge?</p>
                <p className="mt-1 text-sm text-indigo-50">Get a free assessment from the team that built this.</p>
                <ButtonLink href="/contact" variant="light" className="mt-4" arrow>
                  Talk to us
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-slate-50" aria-labelledby="related-title">
          <div className="container">
            <h2 id="related-title" className="text-2xl font-bold sm:text-3xl">
              Related work
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((c) => (
                <li key={c.slug} className="relative">
                  <CaseStudyCard cs={c} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
