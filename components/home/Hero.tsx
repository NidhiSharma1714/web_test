"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Bot, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { GradientOrbs, NeuralNetwork } from "@/components/ui/NeuralNetwork";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const orbsY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);

  return (
    <section ref={ref} className="section-dark min-h-[100svh] pb-20 pt-32 md:pt-40" aria-labelledby="hero-title">
      <motion.div style={{ y: orbsY }} className="absolute inset-0" aria-hidden="true">
        <GradientOrbs />
      </motion.div>
      <div className="grid-bg absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,#000_30%,transparent_75%)]" aria-hidden="true" />

      <div className="container relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p {...fadeUp(0)} className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> AI-first software engineering
          </motion.p>
          <motion.h1 {...fadeUp(0.08)} id="hero-title" className="mt-6 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[4rem]">
            Build intelligent software that <span className="text-gradient">moves the numbers</span>
          </motion.h1>
          <motion.p {...fadeUp(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            NexaVerse designs, builds and scales custom platforms, cloud systems and production-grade generative AI — so your team ships faster, spends less and delights customers.
          </motion.p>
          <motion.div {...fadeUp(0.24)} className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/contact" size="lg" arrow>
              Get a Free Consultation
            </ButtonLink>
            <ButtonLink href="/ai-solutions" size="lg" variant="ghost">
              Explore AI solutions
            </ButtonLink>
          </motion.div>
          <motion.ul {...fadeUp(0.32)} className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand-cyan" aria-hidden="true" /> ISO 27001 &amp; SOC 2 aligned
            </li>
            <li className="flex items-center gap-2">
              <span className="text-amber-300" aria-hidden="true">
                ★★★★★
              </span>
              4.9/5 from 180+ client reviews
            </li>
          </motion.ul>
        </div>

        <motion.div style={{ y: visualY }} className="relative mx-auto w-full max-w-xl" aria-hidden="true">
          <div className="absolute inset-0 rounded-full bg-radial-glow blur-2xl" />
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
            <NeuralNetwork />
          </motion.div>

          <div className="glass absolute -left-2 top-6 animate-float rounded-2xl px-4 py-3 shadow-glow sm:left-0">
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <Bot className="h-4 w-4 text-brand-cyan" /> AI agent · claims triage
            </p>
            <p className="mt-1 text-sm font-semibold text-white">1,284 claims routed today</p>
          </div>
          <div className="glass absolute -right-2 bottom-10 animate-float rounded-2xl px-4 py-3 shadow-glow [animation-delay:1.5s] sm:right-0">
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <TrendingUp className="h-4 w-4 text-emerald-400" /> Processing time
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-white">
              −64%
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
