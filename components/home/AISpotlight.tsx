import { aiSpotlight } from "@/data/home";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { GradientOrbs, NeuralNetwork } from "@/components/ui/NeuralNetwork";
import { Reveal } from "@/components/ui/Reveal";

export function AISpotlight() {
  return (
    <section className="section section-dark" aria-labelledby="ai-spotlight-title">
      <GradientOrbs />
      <div className="container relative grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">AI spotlight</p>
          <h2 id="ai-spotlight-title" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">
            {aiSpotlight.title}
          </h2>
          <p className="mt-5 text-lg text-slate-300">{aiSpotlight.body}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {aiSpotlight.points.map((p) => (
              <li key={p.title} className="glass rounded-2xl p-5 transition hover:border-white/25 hover:bg-white/[0.07]">
                <Icon name={p.icon} className="h-6 w-6 text-brand-cyan" />
                <h3 className="mt-3 font-sans text-base font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{p.text}</p>
              </li>
            ))}
          </ul>
          <ButtonLink href="/ai-solutions" className="mt-10" arrow>
            See AI &amp; GenAI solutions
          </ButtonLink>
        </Reveal>
        <Reveal delay={0.15} className="relative">
          <div className="glass relative overflow-hidden rounded-[2rem] p-6 shadow-glow md:p-10">
            <NeuralNetwork />
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                ["96%", "answer accuracy"],
                ["< 2s", "response time"],
                ["0", "data used to train vendors"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-xl bg-white/5 p-3">
                  <p className="font-display text-xl font-bold text-white">{v}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
