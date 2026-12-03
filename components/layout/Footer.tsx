import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav, site } from "@/config/site";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";


export function Footer() {
  return (
    <footer className="section-dark pb-10 pt-20" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-indigo/60 to-transparent" aria-hidden="true" />
      <div className="container relative">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-slate-400">{site.description}</p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                <span>{site.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                <a href={`tel:${site.phoneHref}`} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {footerNav.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white">{col.title}</h3>
                <ul className="mt-5 space-y-3 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-slate-400 transition hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="glass mt-14 grid items-center gap-6 rounded-3xl p-6 md:grid-cols-2 md:p-8">
          <div>
            <h3 className="text-xl font-semibold">Insights worth your inbox</h3>
            <p className="mt-1 text-sm text-slate-400">One email a month on AI, engineering and product strategy. No spam, unsubscribe anytime.</p>
          </div>
          <NewsletterForm dark />
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-slate-400 md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex items-center gap-2">
            {site.social.map((s) => {
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${s.label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition hover:border-white/40 hover:text-white"
                  >
                    <SocialIcon name={s.label} className="h-4 w-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
