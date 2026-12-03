"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { caseStudies, caseStudyCategories } from "@/data/caseStudies";
import { CaseStudyCard } from "@/components/sections/CaseStudyCard";
import { FilterTabs } from "@/components/ui/FilterTabs";

export function CaseStudyGrid() {
  const industries = useMemo(() => ["All industries", ...Array.from(new Set(caseStudies.map((c) => c.industry)))], []);
  const [cat, setCat] = useState<(typeof caseStudyCategories)[number]>("All");
  const [industry, setIndustry] = useState("All industries");

  const list = caseStudies.filter((c) => (cat === "All" || c.category === cat) && (industry === "All industries" || c.industry === industry));

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <FilterTabs label="Filter by service" options={caseStudyCategories} value={cat} onChange={setCat} />
        <label className="flex items-center gap-3 text-sm font-medium text-slate-600">
          Industry
          <select value={industry} onChange={(e) => setIndustry(e.target.value)} className="input w-auto py-2">
            {industries.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-4 text-sm text-slate-500" aria-live="polite">
        {list.length} {list.length === 1 ? "project" : "projects"} found
      </p>
      <motion.ul layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((cs) => (
            <motion.li key={cs.slug} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="relative">
              <CaseStudyCard cs={cs} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && (
        <p className="card mt-8 p-10 text-center text-slate-600">
          No projects match these filters yet — try another combination, or ask us about similar work.
        </p>
      )}
    </>
  );
}
