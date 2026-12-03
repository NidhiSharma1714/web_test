"use client";

import { usePathname } from "next/navigation";
import { CalendarCheck, Clock, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Pre-footer conversion banner. Hidden on /contact, where the form already is. */
export function PreFooterCTA() {
  const pathname = usePathname();
  if (pathname?.startsWith("/contact")) return null;

  return (
    <section aria-labelledby="prefooter-cta" className="relative bg-white py-20 md:py-28">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-6 py-14 text-center shadow-lift sm:px-12 md:py-16">
            <div className="grid-bg absolute inset-0 opacity-30" aria-hidden="true" />
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/20 blur-3xl" aria-hidden="true" />
            <div className="relative mx-auto max-w-3xl">
              <h2 id="prefooter-cta" className="text-3xl font-bold text-white sm:text-4xl">
                Have a project in mind? Let&rsquo;s map it out together.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-50">
                Book a free 30-minute consultation with a senior architect. You&rsquo;ll leave with clear next steps, a rough estimate and zero obligation.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <ButtonLink href="/contact" variant="light" size="lg" arrow>
                  Get a Free Consultation
                </ButtonLink>
                <ButtonLink href="/case-studies" variant="ghost" size="lg">
                  See our work
                </ButtonLink>
              </div>
              <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-indigo-50">
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4" aria-hidden="true" /> Reply within 1 business day
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" /> NDA on request
                </li>
                <li className="flex items-center gap-2">
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Kick-off in 2 weeks
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
