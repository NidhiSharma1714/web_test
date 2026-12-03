import { posts } from "@/data/blog";
import { BlogCard } from "@/components/sections/BlogCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LatestBlogs() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section className="section bg-white" aria-labelledby="blogs-title">
      <div className="container">
        <SectionHeading
          eyebrow="Insights"
          title={<span id="blogs-title">Ideas from the build floor</span>}
          text="Practical lessons from our engineers, designers and AI specialists."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {latest.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.08}>
              <BlogCard post={p} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <ButtonLink href="/blog" variant="secondary" arrow>
            Read the blog
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
