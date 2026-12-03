import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { aiCapabilities, aiRoadmap, aiStack, aiStats, responsibleAi } from "@/data/ai";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Marquee } from "@/components/ui/Marquee";
import { TiltCard } from "@/components/ui/TiltCard";
import { GradientOrbs, NeuralNetwork } from "@/components/ui/NeuralNetwork";

export const metadata = buildMetadata({
  title: "AI & Generative AI Solutions",
  description:
    "Production-grade generative AI: LLM applications, AI agents, RAG chatbots, machine learning and computer vision — built responsibly and measured against your KPIs.",
  path: "/ai-solutions",
});

/** Whole page uses the dark, glowing AI theme. */
export default function AISolutionsPage() {
  return (
    <div className="bg-navy-950">
      <PageHero
        crumb="AI Solutions"
        eyebrow="AI & Generative AI"
        title={
          <>
            AI that ships to production <span className="text-gradient">and pays for itself</span>
          </>
        }
        text="From LLM copilots and autonomous agents to RAG assistants and computer vision, we turn AI ambition into reliable systems — grounded in your data, governed by your rules and measured from day one."
        actions={
          <>
            <ButtonLink href="/contact" size="lg" arrow>
              Book an AI discovery call
            </ButtonLink>
            <ButtonLink href="#roadmap" size="lg" variant="ghost">
              See our roadmap
            </ButtonLink>
          </>
        }
        visual={
          <div className="relative">
            <div className="absolute inset-0 animate-pulse-glow rounded-full bg-radial-glow blur-2xl" aria-hidden="true" />
            <NeuralNetwork />
          </div>
        }
      />

      <section className="section-dark border-y border-white/10 py-12" aria-label="AI in numbers">
        <dl className="container grid gap-8 text-center sm:grid-cols-3">
          {aiStats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-slate-400">{s.label}</dt>
              <dd className="font-display text-4xl font-bold text-gradient">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section section-dark" aria-labelledby="capabilities-title">
        <GradientOrbs className="opacity-60" />
        <div className="container relative">
          <SectionHeading
            eyebrow="Capabilities"
            title={<span id="capabilities-title">One team for the full AI stack</span>}
            text="Strategy, data, models, integration and UX — delivered together so nothing stalls between proof of concept and production."
          />
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aiCapabilities.map((c, i) => (
              <Reveal as="li" key={c.id} delay={(i % 3) * 0.08}>
                <TiltCard>
                  <article id={c.id} className="glass group relative h-full overflow-hidden rounded-3xl p-7 transition-colors hover:border-brand-violet/50">
                    <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-violet/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                      <Icon name={c.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="relative mt-6 text-xl font-semibold">{c.title}</h3>
                    <p className="relative mt-3 text-sm leading-relaxed text-slate-300">{c.text}</p>
                    <ul className="relative mt-5 space-y-2">
                      {c.points.map((p) => (
                        <li key={p} className="flex items-center gap-2.5 text-sm text-slate-200">
                          <Check className="h-4 w-4 text-brand-cyan" aria-hidden="true" /> {p}
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-dark py-14" aria-labelledby="stack-title">
        <h2 id="stack-title" className="container text-center font-sans text-sm font-semibold uppercase tracking-[0.16em] !text-slate-400">
          Model-agnostic — we work with the best tool for each job
        </h2>
        <Marquee className="mt-8">
          <ul className="flex">
            {aiStack.map((t) => (
              <li key={t} className="glass mx-3 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium text-slate-200">
                {t}
              </li>
            ))}
          </ul>
        </Marquee>
      </section>

      <section id="roadmap" className="section section-dark" aria-labelledby="roadmap-title">
        <div className="container relative">
          <SectionHeading
            eyebrow="Roadmap"
            title={<span id="roadmap-title">From idea to production in about 14 weeks</span>}
            text="Each phase ends with a clear go/no-go decision, so you only invest further when the numbers justify it."
          />
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="absolute bottom-0 left-[1.4rem] top-0 w-px bg-gradient-to-b from-brand-blue via-brand-violet to-transparent" aria-hidden="true" />
            <ol className="relative">
            {aiRoadmap.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.1} className="relative pb-12 pl-16 last:pb-0">
                <span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-navy-950 font-display text-sm font-bold text-white ring-2 ring-brand-violet shadow-glow">
                  {i + 1}
                </span>
                <p className="text-sm font-semibold text-brand-cyan">{r.phase}</p>
                <h3 className="mt-1 text-xl font-semibold">{r.title}</h3>
                <p className="mt-2 text-slate-300">{r.text}</p>
              </Reveal>
            ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="responsible-ai" className="section section-dark" aria-labelledby="rai-title">
        <GradientOrbs className="opacity-50" />
        <div className="container relative grid items-center gap-14 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            align="left"
            eyebrow="Responsible AI"
            title={<span id="rai-title">Trust is a feature we build in</span>}
            text="Safety, privacy and transparency are designed into every system — not added after a headline. Our framework satisfies security reviews and regulators alike."
          />
          <ul className="grid gap-5 sm:grid-cols-2">
            {responsibleAi.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.08} className="glass rounded-3xl p-6">
                <Icon name={r.icon} className="h-7 w-7 text-brand-cyan" />
                <h3 className="mt-4 text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{r.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
