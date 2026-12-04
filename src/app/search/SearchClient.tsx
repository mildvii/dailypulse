"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories, categoryBySlug } from "@/config/site";
import type { PostMeta } from "@/lib/posts";

function normalize(text: string) {
  return text.toLowerCase().replace(/\s+/g, "");
}

export function SearchClient({ posts }: { posts: PostMeta[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) setQuery(q);
  }, []);

  const results = useMemo(() => {
    const q = normalize(query);
    const base = category === "all" ? posts : posts.filter((p) => p.category === category);
    if (!q) return base;
    return base.filter((p) => {
      const haystack = normalize(
        [p.title, p.description, p.tags.join(" "), categoryBySlug[p.category]?.name ?? ""].join(" "),
      );
      return haystack.includes(q);
    });
  }, [query, category, posts]);

  const popularTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "ko"))
      .slice(0, 8)
      .map(([tag]) => tag);
  }, [posts]);

  return (
    <div>
      <div className="border border-line bg-paper p-2">
        <div className="flex items-center gap-2 px-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-ink-mute">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
            <path d="m16.5 16.5 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="키워드, 태그, 기사 제목으로 검색"
            aria-label="기사 검색"
            className="w-full bg-transparent py-3 text-[15px] text-ink placeholder:text-ink-mute/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="shrink-0 rounded-full px-2 py-1 text-[11px] text-ink-mute hover:text-ink"
            >
              지우기
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full border px-3.5 py-1.5 text-[12px] transition-colors ${
            category === "all" ? "border-ink bg-ink text-paper" : "border-line text-ink-soft hover:border-ink"
          }`}
        >
          전체
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setCategory(c.slug)}
            className={`rounded-full border px-3.5 py-1.5 text-[12px] transition-colors ${
              category === c.slug ? "border-ink bg-ink text-paper" : "border-line text-ink-soft hover:border-ink"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-8 flex items-baseline justify-between border-b border-line pb-2">
        <p className="text-[13px] text-ink-soft">
          검색 결과 <span className="font-semibold text-ink">{results.length}</span>건
        </p>
        <div className="hidden flex-wrap gap-2 sm:flex">
          {popularTags.slice(0, 4).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(tag)}
              className="text-[11.5px] text-ink-mute hover:text-accent"
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-[18px] font-semibold text-ink">검색 결과가 없습니다</p>
          <p className="mt-2 text-[13px] text-ink-soft">
            다른 키워드로 검색하거나, 섹션을 선택해 전체 기사를 둘러보세요.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="rounded-full border border-line px-3.5 py-1.5 text-[12px] text-ink-soft hover:border-ink hover:text-ink"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <ul className="mt-2 divide-y divide-line">
          {results.map((post) => (
            <li key={post.slug} className="py-4">
              <Link href={`/posts/${post.slug}`} className="group block">
                <div className="flex items-center gap-2 text-[11px] text-ink-mute">
                  <span className="font-medium text-ink-soft">{categoryBySlug[post.category].name}</span>
                  <span className="text-line">·</span>
                  <span>{post.date.replaceAll("-", ".")}</span>
                  <span className="text-line">·</span>
                  <span>{post.readingMinutes}분</span>
                </div>
                <h2 className="mt-1 font-display text-[16px] font-semibold leading-[1.45] text-ink group-hover:text-accent">
                  {post.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.7] text-ink-soft">{post.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
