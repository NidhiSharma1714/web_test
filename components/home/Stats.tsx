import { stats } from "@/data/home";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

export function Stats() {
  return (
    <section aria-label="NexaVerse in numbers" className="bg-white py-16 md:py-20">
      <div className="container">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="card flex flex-col-reverse p-6 text-center md:p-8">
              <dt className="mt-2 text-sm font-medium text-slate-600">{s.label}</dt>
              <dd className="font-display text-4xl font-bold text-ink md:text-5xl">
                <span className="text-gradient">
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
