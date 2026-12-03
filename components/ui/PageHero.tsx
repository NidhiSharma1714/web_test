import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { GradientOrbs } from "./NeuralNetwork";
import { Reveal } from "./Reveal";

/** Shared dark hero used by inner pages, with breadcrumb and optional actions/visual. */
export function PageHero({
  eyebrow,
  title,
  text,
  crumb,
  actions,
  visual,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  crumb: string;
  actions?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section className="section-dark pb-20 pt-36 md:pb-28 md:pt-44">
      <GradientOrbs />
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-slate-200">
                {crumb}
              </li>
            </ol>
          </nav>
          <Reveal>
            <p className="eyebrow mt-8">{eyebrow}</p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{text}</p>
            {actions && <div className="mt-9 flex flex-wrap gap-4">{actions}</div>}
          </Reveal>
        </div>
        {visual && <div className="hidden lg:block">{visual}</div>}
      </div>
    </section>
  );
}
