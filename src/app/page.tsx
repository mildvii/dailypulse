import Link from "next/link";
import type { Metadata } from "next";
import { categories, categoryBySlug, site } from "@/config/site";
import { getAllTags, getAllPosts, getFeatured, formatDateShort } from "@/lib/posts";
import { PostCard, PostRankRow, CategoryTag, PostMetaLine } from "@/components/PostCard";
import { Cover } from "@/components/Cover";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const posts = getAllPosts();
  const featured = getFeatured();
  const rest = posts.filter((p) => p.slug !== featured?.slug);
  const latest = rest.slice(0, 4);
  const picks = rest.slice(0, 3);
  const tags = getAllTags().slice(0, 12);
  const avgChars = Math.round(posts.reduce((sum, p) => sum + p.charCount, 0) / Math.max(posts.length, 1));

  return (
    <>
      {/* ---------------- 히어로 ---------------- */}
      <section aria-labelledby="hero-heading" className="border-b border-line">
        <div className="shell grid gap-10 pb-12 pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-10">
          {featured && (
            <div className="lg:col-span-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="kicker rounded-sm bg-accent px-2 py-1 text-[10px] text-white">
                  COVER STORY
                </span>
                <span className="text-[11.5px] text-ink-mute">{formatDateShort(featured.date)} 발행</span>
              </div>

              <Link href={`/posts/${featured.slug}`} className="group block">
                <Cover
                  post={featured}
                  size="lg"
                  className="aspect-[16/9] w-full sm:aspect-[21/9]"
                  priorityLabel={categoryBySlug[featured.category].nameEn}
                />
                <h1
                  id="hero-heading"
                  className="mt-6 font-display text-display-lg font-extrabold text-balance text-ink transition-colors group-hover:text-accent"
                >
                  {featured.title}
                </h1>
                <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.8] text-ink-soft">
                  {featured.description}
                </p>
              </Link>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
                <CategoryTag category={featured.category} />
                <PostMetaLine post={featured} />
                <Link
                  href={`/posts/${featured.slug}`}
                  className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent hover:underline"
                >
                  기사 읽기
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14m-5-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
          )}

          {/* 최신 업데이트 */}
          <aside className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
            <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
              <h2 className="font-display text-[15px] font-bold tracking-tight text-ink">최신 업데이트</h2>
              <span className="kicker text-ink-mute">LATEST</span>
            </div>
            <ul className="mt-1">
              {latest.map((post, i) => (
                <PostRankRow key={post.slug} post={post} rank={i + 1} />
              ))}
            </ul>
            <Link
              href="/search"
              className="mt-4 inline-flex items-center gap-1.5 text-[12px] text-ink-soft hover:text-accent"
            >
              전체 기사 검색하기
              <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </section>

      {/* ---------------- 이번 주 추천 ---------------- */}
      <section aria-labelledby="picks-heading" className="shell py-14">
        <div className="mb-8 flex items-end justify-between border-b border-ink/80 pb-3">
          <div>
            <p className="kicker text-accent">EDITOR&apos;S PICK</p>
            <h2 id="picks-heading" className="mt-1 font-display text-display-md font-extrabold text-ink">
              이번 주, 읽어 두면 좋은 글
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-[12.5px] leading-relaxed text-ink-mute sm:block">
            편집부가 직접 골라 정리한 이번 주의 세 편입니다.
          </p>
        </div>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i + 1} />
          ))}
        </div>
      </section>

      {/* ---------------- 카테고리별 ---------------- */}
      <div className="border-t border-line">
        {categories.map((cat, index) => {
          const catPosts = posts.filter((p) => p.category === cat.slug);
          const [lead, ...others] = catPosts;
          if (!lead) return null;
          return (
            <section key={cat.slug} aria-labelledby={`cat-${cat.slug}`} className="border-b border-line">
              <div className="shell grid gap-8 py-12 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-[13px] text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <span className="kicker text-ink-mute">{cat.nameEn}</span>
                  </div>
                  <h2
                    id={`cat-${cat.slug}`}
                    className="mt-2 font-display text-[26px] font-extrabold tracking-[-0.03em] text-ink"
                  >
                    <Link href={`/category/${cat.slug}`} className="hover:text-accent">
                      {cat.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-[13px] leading-[1.75] text-ink-soft">{cat.description}</p>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="mt-4 inline-flex items-center gap-1 border-b border-ink/30 pb-0.5 text-[12px] font-medium text-ink hover:border-accent hover:text-accent"
                  >
                    {cat.name} 전체 보기
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <Link href={`/posts/${lead.slug}`} className="group block">
                      <Cover post={lead} className="aspect-[16/10] w-full" />
                      <h3 className="mt-4 font-display text-[20px] font-bold leading-[1.4] tracking-[-0.02em] text-ink group-hover:text-accent">
                        {lead.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[13px] leading-[1.7] text-ink-soft">{lead.description}</p>
                      <div className="mt-3">
                        <PostMetaLine post={lead} />
                      </div>
                    </Link>
                  </div>
                  <div className="lg:col-span-7">
                    <div className="flex items-baseline justify-between border-b border-line pb-2">
                      <span className="kicker text-ink-mute">MORE IN {cat.nameEn}</span>
                    </div>
                    <ul>
                      {others.map((post) => (
                        <li key={post.slug} className="border-b border-line/70 py-3 last:border-0">
                          <Link href={`/posts/${post.slug}`} className="group block">
                            <h3 className="text-[14.5px] font-medium leading-[1.55] text-ink group-hover:text-accent">
                              {post.title}
                            </h3>
                            <p className="mt-1 text-[11px] text-ink-mute">
                              {formatDateShort(post.date)} · {post.readingMinutes}분 읽기
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ---------------- 편집부 노트 ---------------- */}
      <section className="bg-ink text-paper">
        <div className="shell grid gap-8 py-16 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="kicker text-accent">ABOUT DAILYPULSE</p>
            <h2 className="mt-3 font-display text-display-md font-extrabold leading-tight text-paper">
              빠르게 쏟아지는 정보보다,
              <br />
              오래 쓸 수 있는 정리가 필요합니다.
            </h2>
            <p className="mt-5 max-w-xl text-[14px] leading-[1.9] text-paper/70">
              데일리펄스는 공개된 자료와 실제 사례를 교차 확인해 글을 씁니다. 숫자와 조건은 기준 시점을 밝히고,
              확인할 수 없는 내용은 추측하지 않습니다. 읽고 나서 오늘 바로 할 수 있는 일을 남기는 것이 목표입니다.
            </p>
          </div>
          <div className="md:col-span-5 md:justify-self-end">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-paper/15">
              {[
                { k: String(categories.length), v: "섹션" },
                { k: String(posts.length), v: "심층 기사" },
                { k: `${Math.round(avgChars / 100) * 100}자`, v: "평균 분량" },
                { k: "0", v: "클릭베이트" },
              ].map((item) => (
                <div key={item.v} className="bg-ink px-5 py-6 text-center">
                  <p className="font-display text-[26px] font-extrabold text-paper">{item.k}</p>
                  <p className="mt-1 text-[11px] text-paper/50">{item.v}</p>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-2 border-b border-paper/40 pb-1 text-[12.5px] text-paper hover:border-accent hover:text-accent"
            >
              편집 원칙 자세히 보기 <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- 태그 ---------------- */}
      <section className="shell py-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
          <h2 className="font-display text-[18px] font-bold text-ink">태그로 찾아보기</h2>
          <Link href="/tags" className="text-[12px] text-ink-mute hover:text-accent">
            전체 태그
          </Link>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {tags.map(({ tag, count }) => (
            <li key={tag}>
              <Link
                href={`/tags#${encodeURIComponent(tag)}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[12.5px] text-ink-soft transition-colors hover:border-ink hover:text-ink"
              >
                {tag}
                <span className="text-[10px] text-ink-mute">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[11.5px] leading-relaxed text-ink-mute">
          {site.brand}는 정보 제공을 목적으로 하며, 기사에 인용된 제도와 가격은 작성 시점 기준입니다. 중요한 결정 전에는
          공식 자료를 함께 확인하세요. 자세한 내용은 <Link href="/about" className="link-underline">소개</Link>와{" "}
          <Link href="/privacy" className="link-underline">개인정보처리방침</Link>에서 확인할 수 있습니다.
        </p>
      </section>
    </>
  );
}
