import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { ButtonLink } from "@/components/ui/Button";

export function ServicesGrid() {
  return (
    <section className="section bg-slate-50" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          eyebrow="What we do"
          title={<span id="services-title">End-to-end engineering, <span className="text-gradient">one accountable partner</span></span>}
          text="Strategy, design, engineering and AI under one roof — so nothing gets lost between vendors and every release moves a business metric."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 4) * 0.06}>
              <TiltCard>
                <Link
                  href={`/services#${s.id}`}
                  className="card group flex h-full flex-col p-7 transition-shadow duration-300 hover:shadow-lift"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-md">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-indigo">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <ButtonLink href="/services" variant="secondary" arrow>
            View all services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
