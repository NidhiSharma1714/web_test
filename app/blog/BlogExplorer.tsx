"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { blogCategories, posts } from "@/data/blog";
import { BlogCard } from "@/components/sections/BlogCard";
import { FilterTabs } from "@/components/ui/FilterTabs";

export function BlogExplorer() {
  const [cat, setCat] = useState<(typeof blogCategories)[number]>("All");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts
      .filter((p) => !p.featured)
      .filter((p) => cat === "All" || p.category === cat)
      .filter((p) => !q || `${p.title} ${p.excerpt} ${p.category} ${p.author.name}`.toLowerCase().includes(q));
  }, [cat, query]);

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs label="Filter articles by category" options={blogCategories} value={cat} onChange={setCat} />
        <div className="relative w-full lg:w-80">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="input rounded-full pl-11 pr-10"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-500 hover:text-ink">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-500" aria-live="polite">
        {list.length} {list.length === 1 ? "article" : "articles"}
      </p>
      {list.length > 0 ? (
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="card mt-8 p-10 text-center text-slate-600">No articles match &ldquo;{query}&rdquo;. Try a broader term or another category.</p>
      )}
    </>
  );
}
