import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { contactFaqs, offices } from "@/data/contact";
import { PageHero } from "@/components/ui/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";

export const metadata = buildMetadata({
  title: "Contact Us — Free Consultation",
  description: "Talk to a senior NexaVerse consultant about your software or AI project. Free 30-minute consultation, reply within one business day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact us"
        title={
          <>
            Let&rsquo;s build <span className="text-gradient">what&rsquo;s next</span>
          </>
        }
        text="Tell us where you want to go. A senior consultant will reply within one business day — with ideas, not a sales script."
      />

      <section className="section bg-slate-50" aria-labelledby="form-title">
        <div className="container grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <h2 id="form-title" className="mb-6 text-2xl font-bold sm:text-3xl">
              Book your free consultation
            </h2>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1} className="space-y-5">
            <div className="rounded-3xl bg-navy-950 p-7 text-slate-300">
              <h2 className="text-xl font-semibold !text-white">Prefer to talk directly?</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-brand-cyan" aria-hidden="true" />
                  <a href={`mailto:${site.email}`} className="text-white hover:underline">
                    {site.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-brand-cyan" aria-hidden="true" />
                  <a href={`tel:${site.phoneHref}`} className="text-white hover:underline">
                    {site.phone}
                  </a>
                </li>
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-sm">
                Our AI assistant (bottom-right) can also answer questions about services, pricing models and availability, day or night.
              </p>
            </div>
            {offices.map((o) => (
              <div key={o.city} className="card p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-indigo">{o.region}</p>
                <h3 className="mt-1 text-lg font-semibold">{o.city}</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" /> {o.address}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-slate-400" aria-hidden="true" /> {o.phone}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" /> {o.hours}
                  </li>
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16" aria-labelledby="map-title">
        <div className="container">
          <h2 id="map-title" className="sr-only">
            Headquarters map
          </h2>
          {/* Replace bbox/marker with your real office coordinates, or swap for a Google Maps embed. */}
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 shadow-soft">
            <iframe
              title="Map showing NexaVerse headquarters in San Francisco"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-122.4060%2C37.7850%2C-122.3910%2C37.7950&layer=mapnik&marker=37.7900%2C-122.3985"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-[380px] w-full md:h-[440px]"
            />
          </div>
        </div>
      </section>

      <section className="section bg-slate-50" aria-labelledby="contact-faq-title">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading align="left" eyebrow="FAQ" title={<span id="contact-faq-title">Before you get in touch</span>} />
          <Reveal>
            <Accordion items={contactFaqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
