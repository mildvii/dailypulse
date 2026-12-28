import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryBySlug, site } from "@/config/site";
import { getAllSlugs, getPost, getRelated, formatDate } from "@/lib/posts";
import { CategoryTag } from "@/components/PostCard";
import { Cover } from "@/components/Cover";
import { Toc } from "@/components/Toc";
import { ShareBar } from "@/components/ShareBar";
import { AdSlot } from "@/components/Adsense";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "기사를 찾을 수 없습니다" };
  const cat = categoryBySlug[post.category];
  const url = `/posts/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: site.brand,
      locale: site.locale,
      publishedTime: `${post.date}T09:00:00+09:00`,
      modifiedTime: `${post.updated ?? post.date}T09:00:00+09:00`,
      section: cat.name,
      tags: post.tags,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/og-image.png"],
    },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const cat = categoryBySlug[post.category];
  const related = getRelated(post, 3);
  const url = `${site.url}/posts/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: `${post.date}T09:00:00+09:00`,
    dateModified: `${post.updated ?? post.date}T09:00:00+09:00`,
    inLanguage: "ko",
    articleSection: cat.name,
    keywords: post.tags.join(", "),
    wordCount: post.charCount,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Organization", name: post.author, url: `${site.url}/about` },
    publisher: {
      "@type": "Organization",
      name: site.brand,
      url: site.url,
    },
    image: `${site.url}/og-image.png`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: site.url },
      { "@type": "ListItem", position: 2, name: cat.name, item: `${site.url}/category/${cat.slug}` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <article className="pb-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 헤더 */}
      <header className="shell pb-8 pt-6">
        <nav aria-label="경로" className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-ink-mute">
          <Link href="/" className="hover:text-accent">
            홈
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${cat.slug}`} className="hover:text-accent">
            {cat.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink-soft">{post.title}</span>
        </nav>

        <div className="mt-5 max-w-3xl">
          <CategoryTag category={post.category} />
          <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-extrabold leading-[1.18] tracking-[-0.035em] text-balance text-ink">
            {post.title}
          </h1>
          <p className="mt-4 text-[16px] leading-[1.8] text-ink-soft">{post.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-y border-line py-3.5 text-[12px] text-ink-mute">
            <span className="font-medium text-ink">{post.author}</span>
            <span className="text-line">|</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="text-line">|</span>
            <span>{post.readingMinutes}분 읽기</span>
            <span className="hidden text-line sm:inline">|</span>
            <span className="hidden sm:inline">{post.charCount.toLocaleString("ko-KR")}자</span>
            <div className="ml-auto">
              <ShareBar title={post.title} />
            </div>
          </div>
        </div>
      </header>

      {/* 커버 */}
      <div className="shell">
        <Cover post={post} size="lg" className="h-[180px] w-full sm:h-[260px]" />
        <p className="mt-2 text-right text-[11px] text-ink-mute">
          {site.brand} · {cat.nameEn}
        </p>
      </div>

      {/* 본문 + 목차 */}
      <div className="shell mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-8 lg:col-start-1">
          <div className="article-body" dangerouslySetInnerHTML={{ __html: post.html }} />

          {/* 태그 */}
          {post.tags.length > 0 && (
            <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-line pt-6">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags#${encodeURIComponent(tag)}`}
                  className="rounded-full border border-line px-3 py-1 text-[11.5px] text-ink-soft hover:border-ink hover:text-ink"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          {/* 작성자 */}
          <div className="mt-8 flex gap-4 rounded-sm bg-paper-dim/60 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-bold text-paper">
              펄
            </div>
            <div>
              <p className="text-[13px] font-semibold text-ink">{post.author}</p>
              <p className="mt-1 text-[12.5px] leading-[1.7] text-ink-soft">{site.editor.bio}</p>
              <Link href="/about" className="mt-1.5 inline-block text-[11.5px] text-accent hover:underline">
                편집 원칙 보기 →
              </Link>
            </div>
          </div>

          <AdSlot slot={site.adsenseSlotArticle} className="mt-8" />

          {/* 이전/다음 */}
          <nav aria-label="이전·다음 기사" className="mt-10 grid gap-px overflow-hidden border border-line sm:grid-cols-2">
            {post.prev ? (
              <Link href={`/posts/${post.prev.slug}`} className="group bg-paper p-4 hover:bg-paper-dim/50">
                <span className="kicker text-ink-mute">이전 글</span>
                <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-ink group-hover:text-accent">
                  {post.prev.title}
                </p>
              </Link>
            ) : (
              <div className="p-4" />
            )}
            {post.next ? (
              <Link
                href={`/posts/${post.next.slug}`}
                className="group bg-paper p-4 text-right hover:bg-paper-dim/50 sm:border-l sm:border-line"
              >
                <span className="kicker text-ink-mute">다음 글</span>
                <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-ink group-hover:text-accent">
                  {post.next.title}
                </p>
              </Link>
            ) : (
              <div className="p-4" />
            )}
          </nav>
        </div>

        {/* 사이드 */}
        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-[128px]">
            {/* 목차는 넓은 화면에서만 (모바일에서는 본문 아래로 밀려 의미가 없음) */}
            <div className="hidden lg:block">
              <Toc items={post.toc} />
            </div>

            <div className="mt-8 border-t border-line pt-5 lg:mt-8">
              <p className="kicker mb-3 text-ink-mute">RELATED</p>
              <ul className="space-y-4">
                {related.map((item) => (
                  <li key={item.slug} className="group">
                    <Link href={`/posts/${item.slug}`}>
                      <CategoryTag category={item.category} />
                      <p className="mt-1 text-[13px] font-medium leading-[1.55] text-ink group-hover:text-accent">
                        {item.title}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border border-line bg-paper-dim/40 p-5">
              <p className="kicker text-accent">DAILY NOTE</p>
              <p className="mt-2 text-[12.5px] leading-[1.75] text-ink-soft">
                매일 아침, 오늘 알아야 할 흐름을 세 줄로 정리해 전합니다.
              </p>
              <Link href="/search" className="mt-3 inline-block text-[12px] font-medium text-ink hover:text-accent">
                지난 기사 모아보기 →
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* 관련 기사 */}
      <section aria-labelledby="related-heading" className="shell mt-16 border-t border-ink/80 pt-6">
        <div className="flex items-baseline justify-between">
          <h2 id="related-heading" className="font-display text-[20px] font-bold text-ink">
            함께 읽으면 좋은 글
          </h2>
          <Link href={`/category/${cat.slug}`} className="text-[12px] text-ink-mute hover:text-accent">
            {cat.name} 더 보기
          </Link>
        </div>
        <div className="mt-6 grid gap-8 sm:grid-cols-3">
          {related.map((item) => (
            <div key={item.slug} className="group">
              <Link href={`/posts/${item.slug}`}>
                <Cover post={item} className="aspect-[16/9] w-full" />
                <CategoryTag category={item.category} className="mt-3" />
                <h3 className="mt-1.5 font-display text-[15.5px] font-semibold leading-[1.45] text-ink group-hover:text-accent">
                  {item.title}
                </h3>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
