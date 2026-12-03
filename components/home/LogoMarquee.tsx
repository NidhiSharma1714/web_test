import { clients } from "@/data/home";
import { Marquee } from "@/components/ui/Marquee";

/** Placeholder wordmarks; replace each <li> with an <Image> of the real client logo (see README). */
export function LogoMarquee() {
  return (
    <section aria-label="Trusted by" className="border-b border-slate-200 bg-white py-12">
      <div className="container">
        <p className="text-center text-sm font-medium uppercase tracking-[0.16em] text-slate-500">
          Trusted by product teams at 300+ growing companies and enterprises
        </p>
      </div>
      <Marquee className="mt-8">
        <ul className="flex items-center">
          {clients.map((c) => (
            <li key={c} className="mx-8 flex items-center gap-2.5 whitespace-nowrap text-xl font-semibold text-slate-400 transition hover:text-slate-700 md:mx-12">
              <span className="inline-block h-6 w-6 rounded-md bg-gradient-to-br from-slate-300 to-slate-400" aria-hidden="true" />
              <span className="font-display">{c}</span>
            </li>
          ))}
        </ul>
      </Marquee>
    </section>
  );
}
