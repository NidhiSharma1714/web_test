import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { posts } from "@/data/blog";
import { PageHero } from "@/components/ui/PageHero";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { Reveal } from "@/components/ui/Reveal";
import { cn, formatDate } from "@/lib/utils";
import { BlogExplorer } from "./BlogExplorer";

export const metadata = buildMetadata({
  title: "Insights & Resources",
  description: "Practical articles on generative AI, software engineering, cloud, design and technology strategy from the NexaVerse team.",
  path: "/blog",
});

export default function BlogPage() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  return (
    <>
      <PageHero
        crumb="Insights"
        eyebrow="Resources & blog"
        title={
          <>
            Field notes on <span className="text-gradient">AI, engineering and growth</span>
          </>
        }
        text="Hard-won lessons from hundreds of projects — written by the people who built them, for leaders who need to make the next call."
      />

      <section className="bg-white pt-16 md:pt-20" aria-labelledby="featured-title">
        <div className="container">
          <Reveal>
            <article className="group relative grid overflow-hidden rounded-[2rem] bg-navy-950 shadow-lift lg:grid-cols-2">
              <div className={cn("relative min-h-[240px] bg-gradient-to-br", featured.gradient)} aria-hidden="true">
                <div className="grid-bg absolute inset-0 opacity-40" />
                <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-[18px] border-white/25 transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-8 text-slate-300 md:p-12">
                <p className="eyebrow border-white/15 bg-white/5 text-brand-cyan">Featured · {featured.category}</p>
                <h2 id="featured-title" className="mt-5 text-2xl font-bold leading-tight text-white md:text-3xl">
                  <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-4 leading-relaxed">{featured.excerpt}</p>
                <p className="mt-6 flex items-center gap-3 text-sm text-slate-400">
                  {featured.author.name} · <time dateTime={featured.date}>{formatDate(featured.date)}</time> ·
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {featured.readTime} min
                  </span>
                </p>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold text-white">
                  Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white" aria-label="All articles">
        <div className="container">
          <BlogExplorer />
        </div>
      </section>

      <section className="bg-white pb-4" aria-labelledby="newsletter-title">
        <div className="container">
          <div className="card grid items-center gap-6 bg-slate-50 p-8 md:grid-cols-2 md:p-12">
            <div>
              <h2 id="newsletter-title" className="text-2xl font-bold">
                Get the monthly briefing
              </h2>
              <p className="mt-2 text-slate-600">The best of our writing on AI and engineering, plus early access to reports. One email a month.</p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
