import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { engagementModels, serviceFaqs, services } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Software Development Services",
  description:
    "Custom software, web & mobile apps, cloud & DevOps, UI/UX, data engineering, QA, consulting and cybersecurity — delivered by one accountable team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Services"
        title={
          <>
            Everything you need to <span className="text-gradient">design, build and scale</span>
          </>
        }
        text="Eight specialist practices, one delivery team. Pick a single service or combine them into a full product squad — either way you get senior people, transparent reporting and code you own."
        actions={
          <>
            <ButtonLink href="/contact" size="lg" arrow>
              Get a Free Consultation
            </ButtonLink>
            <ButtonLink href="#engagement" size="lg" variant="ghost">
              Engagement models
            </ButtonLink>
          </>
        }
      />

      {/* Quick index */}
      <nav aria-label="Services on this page" className="sticky top-[var(--header-h)] z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <ul className="no-scrollbar container flex gap-1 overflow-x-auto py-3">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-ink">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-white">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={cn("py-16 md:py-24", i % 2 === 1 && "bg-slate-50")}>
            <div className="container grid items-start gap-12 lg:grid-cols-2">
              <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <h2 id={`${s.id}-title`} className="mt-6 text-3xl font-bold sm:text-4xl">
                  {s.title}
                </h2>
                <p className="mt-2 text-lg font-medium text-brand-indigo">{s.short}</p>
                <p className="mt-5 leading-relaxed text-slate-600">{s.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {s.stack.map((t) => (
                    <li key={t} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className={cn("grid gap-5 sm:grid-cols-2", i % 2 === 1 && "lg:order-1")}>
                <TiltCard className="sm:col-span-2">
                  <div className="card h-full p-7">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">What we deliver</h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {s.offerings.map((o) => (
                        <li key={o} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-indigo" aria-hidden="true" /> {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
                {s.outcomes.map((o) => (
                  <div key={o} className="rounded-3xl bg-navy-950 p-6 text-white shadow-soft">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">Typical outcome</p>
                    <p className="mt-2 font-display text-lg font-semibold leading-snug">{o}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <section id="engagement" className="section section-dark" aria-labelledby="engagement-title">
        <div className="container relative">
          <SectionHeading
            eyebrow="Engagement models"
            title={<span id="engagement-title">Work with us the way that suits you</span>}
            text="Every model includes a dedicated delivery lead, weekly reporting and full code ownership."
          />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {engagementModels.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 0.08}>
                <div className="glass h-full rounded-3xl p-8 transition hover:-translate-y-1 hover:border-white/25">
                  <Icon name={m.icon} className="h-8 w-8 text-brand-cyan" />
                  <h3 className="mt-5 text-xl font-semibold">{m.title}</h3>
                  <p className="mt-1 text-sm text-brand-cyan">Best for: {m.best}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{m.description}</p>
                  <ul className="mt-6 space-y-2.5">
                    {m.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-sm">
                        <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="faq-title">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title={<span id="faq-title">Questions we hear most</span>}
            text="Can't find your answer? Our consultants reply within one business day."
          />
          <Reveal>
            <Accordion items={serviceFaqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
