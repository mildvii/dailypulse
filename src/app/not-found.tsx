import Link from "next/link";
import { categories } from "@/config/site";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-serif text-[64px] leading-none text-accent">404</p>
      <h1 className="mt-4 font-display text-[26px] font-extrabold text-ink">페이지를 찾을 수 없습니다</h1>
      <p className="mt-3 max-w-md text-[14px] leading-[1.8] text-ink-soft">
        주소가 바뀌었거나 삭제된 기사일 수 있습니다. 아래 섹션에서 원하는 글을 찾아보세요.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            className="rounded-full border border-line px-4 py-2 text-[12.5px] text-ink-soft hover:border-ink hover:text-ink"
          >
            {c.name}
          </Link>
        ))}
      </div>
      <Link href="/" className="mt-8 text-[13px] font-medium text-accent hover:underline">
        홈으로 돌아가기
      </Link>
    </div>
  );
}
