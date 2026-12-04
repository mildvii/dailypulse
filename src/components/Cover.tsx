import { categoryBySlug } from "@/config/site";
import type { PostMeta } from "@/lib/posts";

type Props = {
  post: Pick<PostMeta, "category" | "title" | "tags">;
  className?: string;
  /** 히어로 등 큰 커버에서는 모티프를 크게 */
  size?: "sm" | "lg";
  priorityLabel?: string;
};

/**
 * 외부 이미지 없이 카테고리 색과 타이포그래피로 만드는 지면 커버.
 * (이미지 404·저작권 이슈를 없애고 로딩 속도를 지키기 위한 선택입니다.)
 */
export function Cover({ post, className = "", size = "sm", priorityLabel }: Props) {
  const cat = categoryBySlug[post.category];
  const label = priorityLabel ?? cat.nameEn;

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[3px] bg-gradient-to-br ${cat.cover} ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 cover-grid opacity-[0.55]" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_0%,rgba(255,255,255,0.18),transparent_60%)]" />

      {/* 펄스 모티프 */}
      <svg
        className={`absolute inset-x-0 top-1/2 w-full -translate-y-1/2 text-white/25 ${
          size === "lg" ? "h-24" : "h-14"
        }`}
        viewBox="0 0 400 60"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 32h86l10-14 12 30 12-40 14 44 12-22h34l8-10 9 18 8-8h195"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* 큰 고스트 워드 — 빈 공간을 지면의 리듬으로 채운다 */}
      <span
        className={`pointer-events-none absolute -bottom-3 right-2 select-none font-display font-extrabold leading-none tracking-[-0.07em] text-white/[0.08] ${
          size === "lg" ? "text-[120px] sm:text-[170px]" : "text-[64px]"
        }`}
      >
        {cat.nameEn.split(/[ &]+/)[0]}
      </span>

      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
        <span
          className={`font-serif tracking-[0.14em] text-white/70 ${size === "lg" ? "text-[13px]" : "text-[11px]"}`}
        >
          {label}
        </span>
        <span
          className={`font-display font-semibold leading-snug text-white/95 ${
            size === "lg" ? "text-[15px] sm:text-[16px]" : "text-[12px]"
          }`}
        >
          {post.tags[0] ? `# ${post.tags[0]}` : "데일리펄스"}
        </span>
      </div>
    </div>
  );
}
