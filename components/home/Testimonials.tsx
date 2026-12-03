"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "@/data/home";
import { GradientOrbs } from "@/components/ui/NeuralNetwork";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const count = testimonials.length;
  const autoplay = playing && !reduce;

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => setI((n) => (n + 1) % count), 7000);
    return () => clearInterval(t);
  }, [autoplay, count]);

  const t = testimonials[i];
  const go = (d: number) => setI((n) => (n + d + count) % count);

  return (
    <section className="section section-dark" aria-labelledby="testimonials-title" aria-roledescription="carousel">
      <GradientOrbs />
      <div className="container relative">
        <SectionHeading eyebrow="Client stories" title={<span id="testimonials-title">Partners, not vendors</span>} />
        <div className="glass relative mx-auto mt-14 max-w-4xl rounded-[2rem] p-8 md:p-14">
          <Quote className="absolute -top-6 left-8 h-12 w-12 rounded-2xl bg-brand-gradient p-3 text-white shadow-glow" aria-hidden="true" />
          <div aria-live={autoplay ? "off" : "polite"} className="min-h-[220px] md:min-h-[190px]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
              >
                <blockquote className="font-display text-xl leading-relaxed text-white md:text-2xl">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient font-semibold text-white" aria-hidden="true">
                    {t.name
                      .split(" ")
                      .map((p) => p[0])
                      .slice(-2)
                      .join("")}
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{t.name}</span>
                    <span className="block text-sm text-slate-400">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex gap-2">
              {testimonials.map((_, n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setI(n)}
                  aria-label={`Show testimonial ${n + 1}`}
                  aria-current={n === i}
                  className="flex h-6 items-center"
                >
                  <span className={`block h-2 rounded-full transition-all ${n === i ? "w-8 bg-brand-cyan" : "w-2 bg-white/30 hover:bg-white/60"}`} />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {!reduce && (
                <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause rotation" : "Play rotation"} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 hover:border-white/40">
                  {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                </button>
              )}
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 hover:border-white/40">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 hover:border-white/40">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
