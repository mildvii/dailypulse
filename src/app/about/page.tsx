import type { Metadata } from "next";
import Link from "next/link";
import { categories, site } from "@/config/site";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "사이트 소개와 편집 원칙",
  description:
    "데일리펄스는 테크·AI, 경제·생활, 트렌드·문화, 심층 가이드를 다루는 디지털 매거진입니다. 누가 쓰고, 어떻게 검증하며, 무엇을 쓰지 않는지 밝힙니다.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "확인한 것과 추측을 구분합니다",
    body:
      "제도·가격·정책처럼 바뀌는 정보는 기준 시점을 밝히고 공식 자료를 함께 안내합니다. 확인할 수 없는 내용은 단정하지 않고 '확인 필요'로 남깁니다.",
  },
  {
    title: "읽고 바로 할 수 있게 씁니다",
    body:
      "모든 글은 오늘 할 수 있는 행동 하나를 남기는 것을 목표로 합니다. 체크리스트, 표, 순서도를 적극적으로 씁니다.",
  },
  {
    title: "광고와 기사를 구분합니다",
    body:
      "광고는 본문과 분리해 표시하며, 광고비를 받고 특정 제품을 추천하는 기사를 쓰지 않습니다. 제휴가 있는 경우에는 본문에 명시합니다.",
  },
  {
    title: "타인의 글을 옮기지 않습니다",
    body:
      "공개 자료를 인용할 때는 출처를 밝히고, 문장을 그대로 가져오지 않습니다. 사례는 익명화하거나 재구성해 개인정보가 드러나지 않게 합니다.",
  },
  {
    title: "클릭을 부르는 제목보다 내용을 맞춥니다",
    body:
      "자극적인 제목, 근거 없는 공포, 과장된 수익 약속을 쓰지 않습니다. 제목이 약속한 것을 본문에서 반드시 다룹니다.",
  },
  {
    title: "틀린 것은 고칩니다",
    body:
      "오류를 발견하면 해당 글에 수정 일자를 남기고 내용을 바로잡습니다. 독자 제보는 검토 후 반영하며, 정정 요청은 언제든 받습니다.",
  },
];

const workflow = [
  { step: "01", title: "주제 선정", body: "독자가 실제로 겪는 문제인지, 공개 자료로 확인 가능한 주제인지 먼저 봅니다." },
  { step: "02", title: "자료 교차 확인", body: "공식 기관·제도 안내·업계 자료를 두 곳 이상 대조하고 기준 시점을 기록합니다." },
  { step: "03", title: "구조 설계", body: "독자가 따라 할 수 있도록 단계, 표, 체크리스트로 구조를 잡습니다." },
  { step: "04", title: "작성과 교정", body: "쉬운 문장으로 쓰고, 숫자와 링크를 다시 확인한 뒤 발행합니다." },
  { step: "05", title: "사후 점검", body: "제도 변경이나 독자 제보가 있으면 수정 일자를 남기고 업데이트합니다." },
];

export default function AboutPage() {
  const posts = getAllPosts();

  return (
    <div>
      <header className="border-b border-line bg-paper-dim/40">
        <div className="shell py-14">
          <p className="kicker text-accent">ABOUT</p>
          <h1 className="mt-2 max-w-3xl font-display text-display-lg font-extrabold text-balance text-ink">
            매일의 흐름을 읽고,
            <br />
            오래 쓸 수 있는 정리를 남깁니다.
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.9] text-ink-soft">{site.description}</p>
        </div>
      </header>

      <div className="shell grid gap-12 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <section aria-labelledby="what">
            <h2 id="what" className="font-display text-[22px] font-bold text-ink">
              데일리펄스가 하는 일
            </h2>
            <div className="mt-4 space-y-4 text-[14.5px] leading-[1.9] text-ink-soft">
              <p>
                데일리펄스는 테크·AI, 경제·생활, 트렌드·문화, 심층 가이드 네 섹션으로 운영되는 디지털 매거진입니다.
                뉴스 속보를 빠르게 전하는 대신, 이미 일어난 변화가 <strong className="font-semibold text-ink">내 일과 생활에 어떤 의미인지</strong>를
                정리하는 데 집중합니다.
              </p>
              <p>
                예를 들어 새로운 AI 도구가 나오면 기능 소개에서 멈추지 않고, 어떤 업무에 붙이면 시간이 줄어드는지,
                어떤 경우에는 쓰지 말아야 하는지를 함께 씁니다. 연말정산이나 주거 지원처럼 조건이 복잡한 주제는
                표와 체크리스트로 바꿔, 읽고 나서 바로 움직일 수 있게 만듭니다.
              </p>
              <p>
                현재까지 {categories.length}개 섹션에 {posts.length}편의 심층 기사를 발행했고, 매주 새 글을 더하고 있습니다.
                모든 글은 발행일과 분량, 읽는 데 걸리는 시간을 함께 표시합니다.
              </p>
            </div>
          </section>

          <section aria-labelledby="principles" id="principles" className="mt-14 scroll-mt-28">
            <div className="flex items-baseline justify-between border-b border-ink/80 pb-2">
              <h2 id="principles-title" className="font-display text-[22px] font-bold text-ink">
                편집 원칙
              </h2>
              <span className="kicker text-ink-mute">SIX RULES</span>
            </div>
            <ol className="mt-6 space-y-6">
              {principles.map((item, i) => (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-0.5 font-serif text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-[1.8] text-ink-soft">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="workflow" className="mt-14">
            <h2 id="workflow" className="font-display text-[22px] font-bold text-ink">
              한 편의 글이 나오기까지
            </h2>
            <ol className="mt-6 overflow-hidden rounded-sm border border-line">
              {workflow.map((item) => (
                <li key={item.step} className="flex gap-4 border-b border-line bg-paper p-4 last:border-0 sm:p-5">
                  <span className="font-serif text-[13px] text-accent">{item.step}</span>
                  <div>
                    <h3 className="text-[14px] font-semibold text-ink">{item.title}</h3>
                    <p className="mt-0.5 text-[13px] leading-[1.75] text-ink-soft">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="disclaimer" className="mt-14 rounded-sm bg-paper-dim/60 p-6">
            <h2 id="disclaimer" className="font-display text-[17px] font-bold text-ink">
              정보 이용에 관한 안내
            </h2>
            <p className="mt-3 text-[13px] leading-[1.85] text-ink-soft">
              본 사이트의 글은 일반적인 정보 제공을 목적으로 하며, 투자·법률·세무·의료에 관한 전문적 조언이 아닙니다.
              제도와 요금, 정책은 변경될 수 있으므로 중요한 결정 전에는 반드시 공식 기관의 최신 자료를 확인하시기 바랍니다.
              본 사이트의 내용을 근거로 한 결정의 결과에 대해 데일리펄스는 책임을 지지 않습니다.
            </p>
          </section>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="sticky top-[128px] space-y-6">
            <div className="border border-line bg-paper p-6">
              <p className="kicker text-accent">EDITOR</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-[14px] font-bold text-paper">
                  펄
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-ink">{site.editor.name}</p>
                  <p className="text-[11.5px] text-ink-mute">{site.editor.role}</p>
                </div>
              </div>
              <p className="mt-4 text-[12.5px] leading-[1.8] text-ink-soft">{site.editor.bio}</p>
              <a
                href={`mailto:${site.contactEmail}`}
                className="mt-4 inline-block border-b border-ink/30 pb-0.5 text-[12px] text-ink hover:border-accent hover:text-accent"
              >
                {site.contactEmail}
              </a>
            </div>

            <nav aria-label="섹션 안내" className="border border-line p-6">
              <p className="kicker text-ink-mute">SECTIONS</p>
              <ul className="mt-3 space-y-2.5">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/category/${c.slug}`} className="group flex items-baseline justify-between">
                      <span className="text-[13.5px] text-ink group-hover:text-accent">{c.name}</span>
                      <span className="text-[10.5px] text-ink-mute">{c.nameEn}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border border-line p-6">
              <p className="kicker text-ink-mute">POLICY</p>
              <ul className="mt-3 space-y-2 text-[12.5px] text-ink-soft">
                <li>
                  <Link href="/privacy" className="hover:text-accent">
                    개인정보처리방침
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-accent">
                    이용약관
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-accent">
                    문의 및 정정 요청
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
