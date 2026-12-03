"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { caseStudies } from "@/data/caseStudies";
import { CaseStudyCard } from "@/components/sections/CaseStudyCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

/** Scroll-snap carousel: swipeable on touch, arrow buttons on desktop, keyboard-scrollable. */
export function CaseStudyCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 24), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="section overflow-hidden bg-slate-50" aria-labelledby="cases-title">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Case studies"
            title={<span id="cases-title">Results our clients can measure</span>}
            text="A snapshot of recent work — each one shipped to production and tied to a business KPI."
          />
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={edges.start}
              aria-label="Previous case studies"
              aria-controls="case-track"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-ink transition hover:border-brand-indigo hover:text-brand-indigo disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={edges.end}
              aria-label="Next case studies"
              aria-controls="case-track"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-ink transition hover:border-brand-indigo hover:text-brand-indigo disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <div className="container">
        <ul
          id="case-track"
          ref={track}
          onScroll={update}
          tabIndex={0}
          aria-label="Case studies carousel"
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-8 pt-2 lg:-mx-8 lg:scroll-px-8 lg:px-8"
        >
          {caseStudies.slice(0, 6).map((cs) => (
            <li key={cs.slug} className="relative w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">
              <CaseStudyCard cs={cs} />
            </li>
          ))}
        </ul>
        <div className="mt-4 text-center">
          <ButtonLink href="/case-studies" variant="secondary" arrow>
            Explore all case studies
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
