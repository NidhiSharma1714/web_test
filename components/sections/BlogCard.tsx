import Link from "next/link";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import { cn, formatDate } from "@/lib/utils";

export function BlogCard({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <article className={cn("card group relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-lift", className)}>
      <div className={cn("relative h-44 bg-gradient-to-br", post.gradient)} aria-hidden="true">
        <div className="grid-bg absolute inset-0 opacity-40" />
        <div className="absolute bottom-0 right-6 h-24 w-24 translate-y-1/2 rounded-full border-[14px] border-white/25 transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full bg-brand-indigo/10 px-2.5 py-1 font-semibold text-brand-indigo">{post.category}</span>
          <span className="flex items-center gap-1 text-slate-500">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {post.readTime} min read
          </span>
        </div>
        <h3 className="mt-4 text-lg font-semibold leading-snug">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
        <p className="mt-5 text-xs text-slate-500">
          {post.author.name} · <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
      </div>
    </article>
  );
}
