import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/lib/blog";
import { formatDate } from "@/lib/blog";

/** Editorial post card: category label, title, excerpt, date and reading time. */
export function PostCard({ post, lang, categoryName, minRead, readLabel }: { post: Post; lang: string; categoryName: string; minRead: string; readLabel: string }) {
  return (
    <article className="group relative flex h-full flex-col border-t border-line/15 pt-6">
      <p className="tag-bracket">{categoryName}</p>
      <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-balance" lang="en">
        <Link href={`/${lang}/blog/${post.category}/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-forest">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 line-clamp-3 text-paper/65" lang="en">{post.description}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-6 text-xs uppercase tracking-[0.12em] text-stone">
        <span>
          {formatDate(post.date, lang)} · {post.minutes} {minRead}
        </span>
        <span className="flex shrink-0 items-center gap-1 text-paper transition-transform group-hover:translate-x-0.5" aria-hidden>
          {readLabel} <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
        </span>
      </div>
    </article>
  );
}
