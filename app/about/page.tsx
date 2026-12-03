import { buildMetadata } from "@/lib/seo";
import { culture, milestones, missionVision, partners, team, values } from "@/data/about";
import { stats } from "@/data/home";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Counter } from "@/components/ui/Counter";
import { ButtonLink } from "@/components/ui/Button";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Meet NexaVerse Technologies: 500+ engineers, designers and AI specialists helping ambitious companies turn technology into measurable results since 2012.",
  path: "/about",
});

const avatarGradients = ["from-blue-500 to-indigo-600", "from-indigo-500 to-violet-600", "from-violet-500 to-fuchsia-500", "from-cyan-500 to-blue-600"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About NexaVerse"
        title={
          <>
            Builders, thinkers and <span className="text-gradient">problem-solvers</span> since 2012
          </>
        }
        text="We started as three engineers who believed software partners should be judged on outcomes. Today 500+ specialists across four continents still work that way — with AI now at the heart of what we build."
        actions={
          <ButtonLink href="/careers" size="lg" variant="ghost" arrow>
            Join the team
          </ButtonLink>
        }
      />

      <section className="section bg-white" aria-label="Mission and vision">
        <div className="container grid gap-6 md:grid-cols-2">
          {missionVision.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.1}>
              <div className="card relative h-full overflow-hidden p-8 md:p-10">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-gradient-soft blur-2xl" aria-hidden="true" />
                <Icon name={m.icon} className="relative h-9 w-9 text-brand-indigo" />
                <h2 className="relative mt-5 text-2xl font-bold">{m.title}</h2>
                <p className="relative mt-3 text-lg leading-relaxed text-slate-600">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <dl className="container mt-16 grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-slate-600">{s.label}</dt>
              <dd className="font-display text-4xl font-bold text-gradient">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section bg-slate-50" aria-labelledby="values-title">
        <div className="container">
          <SectionHeading eyebrow="Our values" title={<span id="values-title">How we show up, every day</span>} />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06}>
                <TiltCard>
                  <div className="card h-full p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                      <Icon name={v.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="timeline-title">
        <div className="container relative">
          <SectionHeading eyebrow="Our journey" title={<span id="timeline-title">Fourteen years of shipping</span>} />
          <div className="relative mt-16">
            <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-brand-blue via-brand-violet to-transparent md:left-1/2" aria-hidden="true" />
            <ol className="space-y-12">
              {milestones.map((m, i) => (
                <Reveal as="li" key={m.year} delay={0.05} className="relative grid md:grid-cols-2 md:gap-16">
                  <span className="absolute left-5 top-1.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-brand-cyan ring-4 ring-brand-cyan/20 md:left-1/2" aria-hidden="true" />
                  <div className={cn("pl-14 md:pl-0", i % 2 === 0 ? "md:text-right" : "md:col-start-2")}>
                    <p className="font-display text-3xl font-bold text-gradient">{m.year}</p>
                    <h3 className="mt-1 text-xl font-semibold">{m.title}</h3>
                    <p className="mt-2 text-slate-300">{m.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="team-title">
        <div className="container">
          <SectionHeading
            eyebrow="Leadership"
            title={<span id="team-title">The people accountable for your success</span>}
            text="Senior leaders stay close to delivery — you will know them by name."
          />
          <ul className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">
            {team.map((p, i) => (
              <Reveal as="li" key={p.name} delay={(i % 4) * 0.06}>
                <div className="group text-center">
                  {/* Replace this gradient tile with <Image src="/team/..." /> */}
                  <div className={cn("relative mx-auto flex aspect-square w-full items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br shadow-soft transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-lift", avatarGradients[i % avatarGradients.length])}>
                    <div className="grid-bg absolute inset-0 opacity-30" aria-hidden="true" />
                    <span className="relative font-display text-4xl font-bold text-white/95" aria-hidden="true">
                      {p.initials}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold">{p.name}</h3>
                  <p className="text-sm text-slate-600">{p.role}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-slate-50" aria-labelledby="culture-title">
        <div className="container">
          <SectionHeading
            eyebrow="Culture"
            title={<span id="culture-title">A place where great work happens</span>}
            text="Curious people, real ownership and time to grow."
          />
          <ul className="mt-14 grid auto-rows-[200px] gap-5 md:grid-cols-3">
            {culture.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.05} className={c.span}>
                {/* Gallery tiles: swap gradient for team photos (see README). */}
                <div className={cn("group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-gradient-to-br p-6 text-white shadow-soft", ["from-navy-800 to-brand-indigo", "from-brand-blue to-brand-violet", "from-brand-violet to-fuchsia-500", "from-cyan-600 to-brand-blue", "from-navy-900 to-brand-violet"][i % 5])}>
                  <Icon name={c.icon} className="absolute right-6 top-6 h-10 w-10 text-white/30 transition-transform duration-500 group-hover:scale-125" />
                  <h3 className="text-xl font-semibold !text-white">{c.title}</h3>
                  <p className="mt-1 text-sm text-white/85">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16" aria-labelledby="partners-title">
        <div className="container">
          <h2 id="partners-title" className="text-center font-sans text-sm font-semibold uppercase tracking-[0.16em] !text-slate-500">
            Partnerships &amp; certifications
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <li key={p} className="flex h-20 items-center justify-center rounded-2xl border border-slate-200 px-4 text-center text-sm font-semibold text-slate-600 grayscale transition hover:border-brand-indigo hover:text-brand-indigo">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
