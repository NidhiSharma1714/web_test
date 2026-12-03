import { buildMetadata } from "@/lib/seo";
import { benefits, hiringSteps } from "@/data/careers";
import { culture } from "@/data/about";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { TiltCard } from "@/components/ui/TiltCard";
import { JobsBoard } from "./JobsBoard";

export const metadata = buildMetadata({
  title: "Careers",
  description: "Join 500+ engineers, designers and AI specialists building production software and generative AI for well-known brands. Remote-first roles worldwide.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumb="Careers"
        eyebrow="Careers"
        title={
          <>
            Do the best work of your career, <span className="text-gradient">on problems that matter</span>
          </>
        }
        text="Ship production AI and software used by millions, learn from senior practitioners and grow on a transparent path — from wherever you work best."
        actions={
          <ButtonLink href="#open-roles" size="lg" arrow>
            See open roles
          </ButtonLink>
        }
      />

      <section className="section bg-white" aria-labelledby="benefits-title">
        <div className="container">
          <SectionHeading eyebrow="Benefits" title={<span id="benefits-title">We invest in the people who build with us</span>} />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={(i % 3) * 0.06}>
                <TiltCard>
                  <div className="card h-full p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                      <Icon name={b.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="life-title">
        <div className="container relative">
          <SectionHeading eyebrow="Life at NexaVerse" title={<span id="life-title">Culture you can feel from day one</span>} />
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {culture.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.05} className={c.span}>
                <div className="glass flex h-full items-start gap-4 rounded-3xl p-6">
                  <Icon name={c.icon} className="h-7 w-7 shrink-0 text-brand-cyan" />
                  <div>
                    <h3 className="text-lg font-semibold">{c.title}</h3>
                    <p className="mt-1 text-sm text-slate-300">{c.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
          <ol className="mt-16 grid gap-4 md:grid-cols-5">
            {hiringSteps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-white/10 p-5">
                <p className="font-display text-sm font-bold text-brand-cyan">Step {i + 1}</p>
                <h3 className="mt-1 font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="open-roles" className="section bg-slate-50" aria-labelledby="roles-title">
        <div className="container">
          <SectionHeading align="left" eyebrow="Open roles" title={<span id="roles-title">Find your next role</span>} className="mb-10" />
          <JobsBoard />
        </div>
      </section>
    </>
  );
}
