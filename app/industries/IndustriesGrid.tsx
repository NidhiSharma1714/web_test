"use client";

import { AnimatePresence, motion } from "framer-motion";
import { TriangleExclamationPoint as AlertTriangle, Lightbulb } from "lucide-react";
import { useMemo, useState } from "react";
import { industries, industryGroups } from "@/data/industries";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Icon } from "@/components/ui/Icon";

export function IndustriesGrid() {
  const [group, setGroup] = useState<(typeof industryGroups)[number]>("All");
  const list = useMemo(() => (group === "All" ? industries : industries.filter((i) => i.group === group)), [group]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <FilterTabs label="Filter industries" options={industryGroups} value={group} onChange={setGroup} />
        <p className="text-sm text-slate-500" aria-live="polite">
          Showing {list.length} {list.length === 1 ? "industry" : "industries"}
        </p>
      </div>
      <motion.ul layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((ind) => (
            <motion.li
              key={ind.id}
              id={ind.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <article className="card group flex h-full flex-col p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-md transition-transform group-hover:rotate-6">
                    <Icon name={ind.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold leading-tight">{ind.name}</h2>
                    <p className="text-xs font-medium text-slate-500">{ind.group}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{ind.intro}</p>
                <div className="mt-6 grid flex-1 gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                  <div>
                    <h3 className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-rose-600">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Challenges
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {ind.challenges.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" /> Our solutions
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {ind.solutions.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
