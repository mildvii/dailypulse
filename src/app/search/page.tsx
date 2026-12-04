import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { SearchClient } from "./SearchClient";

export const metadata: Metadata = {
  title: "기사 검색",
  description: "데일리펄스의 모든 기사를 키워드와 섹션으로 찾아보세요.",
  alternates: { canonical: "/search" },
  robots: { index: true, follow: true },
};

export default function SearchPage() {
  const posts = getAllPosts();

  return (
    <div className="shell py-12">
      <div className="mx-auto max-w-3xl">
        <header className="border-b border-ink/80 pb-6">
          <p className="kicker text-accent">SEARCH</p>
          <h1 className="mt-2 font-display text-display-lg font-extrabold text-ink">기사 검색</h1>
          <p className="mt-3 text-[14px] leading-[1.8] text-ink-soft">
            {posts.length}편의 기사를 주제와 키워드로 찾아볼 수 있습니다.
          </p>
        </header>
        <div className="mt-8">
          <SearchClient posts={posts} />
        </div>
      </div>
    </div>
  );
}
