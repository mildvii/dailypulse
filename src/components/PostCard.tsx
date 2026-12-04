import Link from "next/link";
import { categoryBySlug } from "@/config/site";
import { formatDate, type PostMeta } from "@/lib/posts";
import { Cover } from "./Cover";

export function CategoryTag({ category, className = "" }: { category: PostMeta["category"]; className?: string }) {
  const cat = categoryBySlug[category];
  return (
    <span
      className={`kicker inline-flex items-center gap-1.5 text-[10.5px] ${
        cat.tone === "tech"
          ? "text-tech"
          : cat.tone === "economy"
            ? "text-economy"
            : cat.tone === "trend"
              ? "text-trend"
              : "text-guide"
      } ${className}`}
    >
      <span className="inline-block h-1 w-1 rounded-full bg-current" />
      {cat.name}
    </span>
  );
}

export function PostMetaLine({ post }: { post: PostMeta }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-ink-mute">
      <span>{formatDate(post.date)}</span>
      <span className="text-line">·</span>
      <span>{post.readingMinutes}분 읽기</span>
    </div>
  );
}

export function PostCard({ post, index }: { post: PostMeta; index?: number }) {
  return (
    <article className="group">
      <Link href={`/posts/${post.slug}`} className="block">
        <Cover post={post} className="aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-[1.015]" />
        <div className="mt-4">
          <div className="flex items-center gap-2">
            <CategoryTag category={post.category} />
            {typeof index === "number" && (
              <span className="ml-auto font-serif text-[11px] text-ink-mute/70">
                {String(index).padStart(2, "0")}
              </span>
            )}
          </div>
          <h3 className="mt-2 font-display text-[19px] font-bold leading-[1.4] tracking-[-0.02em] text-ink text-balance group-hover:text-accent">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-[13.5px] leading-[1.7] text-ink-soft">{post.description}</p>
          <div className="mt-3">
            <PostMetaLine post={post} />
          </div>
        </div>
      </Link>
    </article>
  );
}

export function PostListRow({ post, index }: { post: PostMeta; index?: number }) {
  return (
    <article className="group border-b border-line py-5 first:pt-0 last:border-0">
      <Link href={`/posts/${post.slug}`} className="grid grid-cols-[1fr_auto] items-start gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CategoryTag category={post.category} />
            <span className="text-[11px] text-ink-mute">{post.readingMinutes}분</span>
          </div>
          <h3 className="mt-1.5 font-display text-[16.5px] font-semibold leading-[1.45] tracking-[-0.015em] text-ink group-hover:text-accent">
            {post.title}
          </h3>
        </div>
        {typeof index === "number" && (
          <span className="font-serif text-[22px] leading-none text-line">{String(index).padStart(2, "0")}</span>
        )}
      </Link>
    </article>
  );
}

export function PostRankRow({ post, rank }: { post: PostMeta; rank: number }) {
  return (
    <li className="group flex gap-3 border-b border-line/70 py-3.5 last:border-0">
      <span className="mt-0.5 font-serif text-[15px] font-semibold leading-none text-accent">
        {String(rank).padStart(2, "0")}
      </span>
      <Link href={`/posts/${post.slug}`} className="flex-1">
        <h3 className="text-[14px] font-medium leading-[1.5] text-ink group-hover:text-accent">{post.title}</h3>
        <p className="mt-1 text-[11px] text-ink-mute">
          {categoryBySlug[post.category].name} · {formatDate(post.date).replace("년 ", ".").replace("월 ", ".").replace("일", "")}
        </p>
      </Link>
    </li>
  );
}
