import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { caseStudies } from "@/data/caseStudies";
import { posts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/ai-solutions", "/industries", "/case-studies", "/blog", "/careers", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...caseStudies.map((c) => ({ url: `${site.url}/case-studies/${c.slug}`, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.5 })),
  ];
}
