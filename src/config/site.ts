/**
 * 데일리펄스(DailyPulse) 사이트 설정
 * ------------------------------------------------------------------
 * 도메인·연락처·애드센스 ID를 바꿀 때는 이 파일 한 곳만 수정하면 됩니다.
 * (public/ads.txt 의 게시자 ID도 함께 바꿔 주세요.)
 */

export const site = {
  name: "데일리펄스",
  nameEn: "DailyPulse",
  /** 브랜드 표기: 헤더·푸터·메타데이터 공통 */
  brand: "데일리펄스 (DailyPulse)",
  tagline: "매일의 흐름을 읽는 인사이트 매거진",
  description:
    "테크·AI, 경제·생활, 트렌드·문화, 심층 가이드까지. 오늘 알아야 할 흐름을 근거와 사례, 바로 써먹을 수 있는 체크리스트로 정리해 전하는 디지털 매거진입니다.",
  /** 운영 도메인 */
  url: "https://dailypulse.co.kr",
  locale: "ko_KR",
  lang: "ko",
  contactEmail: "contact@dailypulse.co.kr",
  editor: {
    name: "데일리펄스 편집부",
    role: "편집·리서치",
    bio: "여러 산업의 공개 자료와 현장의 목소리를 교차 확인해, 읽고 바로 적용할 수 있는 글을 만듭니다.",
  },
  /** 애드센스 게시자 ID (public/ads.txt 의 pub-… 값과 동일) */
  adsensePublisherId: "ca-pub-3760468716769489",
  /** 광고 단위 슬롯 ID — 애드센스에서 광고 단위를 만든 뒤 교체 (0000000000 이면 본문 광고 미노출) */
  adsenseSlotHeader: "0000000000",
  adsenseSlotArticle: "0000000000",
  social: {
    x: "",
    instagram: "",
    rss: "/rss.xml",
  },
  /** 푸터 하단 저작권 표기 시작 연도 */
  since: 2026,
} as const;

export type CategorySlug = "tech" | "economy" | "trend" | "guide";

export type Category = {
  slug: CategorySlug;
  name: string;
  nameEn: string;
  description: string;
  /** 카드·커버에 쓰는 짧은 한 줄 소개 */
  kicker: string;
  /** 커버 배경 그라데이션 */
  cover: string;
  /** 태그/점 표시 색상 (tailwind color token) */
  tone: string;
};

export const categories: Category[] = [
  {
    slug: "tech",
    name: "테크·AI",
    nameEn: "TECH & AI",
    description:
      "인공지능과 디지털 도구가 일과 생활을 바꾸는 방식을, 실제로 써먹을 수 있는 워크플로와 관점으로 풀어냅니다.",
    kicker: "도구보다 중요한 건 순서",
    cover: "from-[#123B41] via-[#1F5C63] to-[#3E8A86]",
    tone: "tech",
  },
  {
    slug: "economy",
    name: "경제·생활",
    nameEn: "MONEY & LIFE",
    description:
      "세금·주거·구독료·저축처럼 매달 반복되는 돈의 문제를, 표와 체크리스트로 정리해 실행 가능한 형태로 전합니다.",
    kicker: "숫자로 확인하는 생활경제",
    cover: "from-[#4A2E0C] via-[#8A5A1E] to-[#C08A3E]",
    tone: "economy",
  },
  {
    slug: "trend",
    name: "트렌드·문화",
    nameEn: "TREND & CULTURE",
    description:
      "소비와 취향, 여가와 콘텐츠의 변화를 데이터와 현장 사례로 읽고 다음 흐름을 미리 짚어 봅니다.",
    kicker: "유행 너머의 구조를 본다",
    cover: "from-[#4B1B30] via-[#8C3B5E] to-[#C06A86]",
    tone: "trend",
  },
  {
    slug: "guide",
    name: "심층 가이드",
    nameEn: "DEEP GUIDE",
    description:
      "계약·이직·기록처럼 한 번의 판단이 오래 남는 일을, 단계별 절차와 확인 항목으로 끝까지 안내합니다.",
    kicker: "한 번 읽고 오래 쓰는 안내서",
    cover: "from-[#1B2B34] via-[#2F4858] to-[#5B7482]",
    tone: "guide",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export const categoryBySlug = Object.fromEntries(
  categories.map((c) => [c.slug, c]),
) as Record<CategorySlug, Category>;

export const navLinks = [
  ...categories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })),
  { href: "/about", label: "소개" },
  { href: "/contact", label: "문의" },
];
