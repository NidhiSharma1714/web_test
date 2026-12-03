import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getPost, posts } from "@/data/blog";
import { GradientOrbs } from "@/components/ui/NeuralNetwork";
import { BlogCard } from "@/components/sections/BlogCard";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return buildMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` });
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="section-dark pb-16 pt-36 md:pt-44">
        <GradientOrbs />
        <div className="container relative max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All articles
          </Link>
          <p className="eyebrow mt-8">{post.category}</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <span>
              By <strong className="text-white">{post.author.name}</strong>, {post.author.role}
            </span>
            · <time dateTime={post.date}>{formatDate(post.date)}</time> ·
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {post.readTime} min read
            </span>
          </p>
        </div>
      </section>
      <article className="section bg-white">
        <div className="container max-w-3xl">
          <p className="text-xl leading-relaxed text-slate-700">{post.excerpt}</p>
          {post.body.map((b, i) => (
            <div key={i} className="mt-8">
              {b.heading && <h2 className="text-2xl font-bold">{b.heading}</h2>}
              <p className="mt-3 text-lg leading-relaxed text-slate-600">{b.text}</p>
            </div>
          ))}
        </div>
      </article>
      <section className="section bg-slate-50" aria-labelledby="more-title">
        <div className="container">
          <h2 id="more-title" className="text-2xl font-bold">
            Keep reading
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
