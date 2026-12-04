import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory, site } from "@/config/site";
import { getPostsByCategory } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return { title: "섹션을 찾을 수 없습니다" };
  return {
    title: `${cat.name} — ${cat.kicker}`,
    description: cat.description,
    alternates: { canonical: `/category/${cat.slug}` },
    openGraph: {
      title: `${cat.name} | ${site.name}`,
      description: cat.description,
      url: `/category/${cat.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  const posts = getPostsByCategory(cat.slug);
  const others = categories.filter((c) => c.slug !== cat.slug);

  return (
    <div>
      <header className={`border-b border-line bg-gradient-to-br ${cat.cover}`}>
        <div className="shell py-14 text-white">
          <p className="kicker text-white/60">{cat.nameEn}</p>
          <h1 className="mt-2 font-display text-display-xl font-extrabold tracking-[-0.04em]">{cat.name}</h1>
          <p className="mt-4 max-w-2xl text-[14.5px] leading-[1.85] text-white/80">{cat.description}</p>
          <p className="mt-6 text-[11.5px] tracking-wide text-white/50">
          총 {posts.length}편의 심층 기사 · 매주 새 글 업데이트
          </p>
        </div>
      </header>

      <div className="shell py-12">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i + 1} />
          ))}
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <h2 className="font-display text-[18px] font-bold text-ink">다른 섹션 둘러보기</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {others.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/category/${c.slug}`}
                  className="group block border border-line p-4 transition-colors hover:border-ink/40 hover:bg-paper-dim/40"
                >
                  <p className="kicker text-ink-mute">{c.nameEn}</p>
                  <p className="mt-1 font-display text-[16px] font-bold text-ink group-hover:text-accent">
                    {c.name}
                  </p>
                  <p className="mt-1 text-[12px] text-ink-soft">{c.kicker}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
