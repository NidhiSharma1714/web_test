import { processSteps } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessTimeline() {
  return (
    <section className="section bg-white" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading
          eyebrow="How we work"
          title={<span id="process-title">A proven path from idea to impact</span>}
          text="Transparent, sprint-based delivery with working software every two weeks — and no surprises on scope or budget."
        />
        <div className="relative mt-16">
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-brand-blue via-brand-indigo to-brand-violet md:left-0 md:top-6 md:h-px md:w-full md:bg-gradient-to-r" aria-hidden="true" />
          <ol className="relative grid gap-10 md:grid-cols-5 md:gap-6">
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.step} delay={i * 0.1} className="relative pl-16 md:pl-0">
              <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient font-display text-sm font-bold text-white shadow-glow ring-8 ring-white md:relative">
                {s.step}
              </span>
              <h3 className="text-xl font-semibold md:mt-6">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
