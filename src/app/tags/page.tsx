import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { CategoryTag } from "@/components/PostCard";

export const metadata: Metadata = {
  title: "태그 모아보기",
  description: "데일리펄스 기사를 주제별 태그로 모아 봤습니다. 관심 있는 키워드에서 시작해 보세요.",
  alternates: { canonical: "/tags" },
};

export default function TagsPage() {
  const tags = getAllTags();
  const posts = getAllPosts();

  return (
    <div className="shell py-12">
      <header className="max-w-2xl border-b border-ink/80 pb-6">
        <p className="kicker text-accent">INDEX</p>
        <h1 className="mt-2 font-display text-display-lg font-extrabold text-ink">태그 모아보기</h1>
        <p className="mt-3 text-[14px] leading-[1.8] text-ink-soft">
          지금까지 다룬 주제를 키워드로 정리했습니다. 궁금한 단어를 눌러 관련 기사를 한 번에 확인하세요.
        </p>
      </header>

      <section aria-labelledby="tag-list" className="mt-8">
        <h2 id="tag-list" className="sr-only">
          전체 태그
        </h2>
        <ul className="flex flex-wrap gap-2">
          {tags.map(({ tag, count }) => (
            <li key={tag}>
              <a
                href={`#${encodeURIComponent(tag)}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[12.5px] text-ink-soft hover:border-ink hover:text-ink"
              >
                {tag}
                <span className="text-[10px] text-ink-mute">{count}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 space-y-12">
        {tags.map(({ tag, count }) => {
          const list = posts.filter((p) => p.tags.includes(tag));
          return (
            <section key={tag} id={encodeURIComponent(tag)} className="scroll-mt-32">
              <div className="flex items-baseline justify-between border-b border-line pb-2">
                <h2 className="font-display text-[19px] font-bold text-ink">#{tag}</h2>
                <span className="text-[11.5px] text-ink-mute">{count}편</span>
              </div>
              <ul className="mt-1 divide-y divide-line/70">
                {list.map((post) => (
                  <li key={post.slug} className="py-3.5">
                    <Link href={`/posts/${post.slug}`} className="group flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <CategoryTag category={post.category} />
                      <span className="text-[14.5px] font-medium text-ink group-hover:text-accent">
                        {post.title}
                      </span>
                      <span className="text-[11px] text-ink-mute">{post.date.replaceAll("-", ".")}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
