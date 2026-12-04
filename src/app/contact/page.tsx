import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "문의 및 제보",
  description:
    "데일리펄스에 기사 오류 정정, 제보, 제휴·광고 문의를 보내는 방법을 안내합니다. 모든 문의는 이메일로 접수합니다.",
  alternates: { canonical: "/contact" },
};

const topics = [
  {
    title: "기사 오류 정정",
    body: "잘못된 수치, 오래된 제도 안내, 깨진 링크를 알려 주세요. 확인 후 수정하고 수정 일자를 남깁니다.",
    mail: "정정",
  },
  {
    title: "취재 제보",
    body: "현장의 사례, 직접 겪은 문제를 보내 주세요. 개인정보는 익명으로 처리합니다.",
    mail: "제보",
  },
  {
    title: "제휴·광고",
    body: "브랜드 협업, 콘텐츠 제휴 문의를 받습니다. 광고성 콘텐츠는 본문에 명확히 표시합니다.",
    mail: "제휴",
  },
  {
    title: "콘텐츠 사용 허락",
    body: "기사 전체 인용, 재배포, 교육 자료 사용에 대한 문의를 받습니다. 출처 표기 조건을 함께 안내합니다.",
    mail: "사용허락",
  },
];

export default function ContactPage() {
  return (
    <div className="shell py-12">
      <div className="mx-auto max-w-3xl">
        <header className="border-b border-ink/80 pb-6">
          <p className="kicker text-accent">CONTACT</p>
          <h1 className="mt-2 font-display text-display-lg font-extrabold text-ink">문의 및 제보</h1>
          <p className="mt-3 max-w-xl text-[14.5px] leading-[1.85] text-ink-soft">
            모든 문의는 이메일로 접수합니다. 영업일 기준 2~3일 안에 답변드리며, 정정 요청은 접수 순서대로 확인합니다.
          </p>
        </header>

        <div className="mt-8 border border-line bg-paper p-6 sm:p-8">
          <p className="kicker text-ink-mute">EMAIL</p>
          <a
            href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("[데일리펄스] 문의")}`}
            className="mt-2 inline-block font-display text-[22px] font-bold tracking-tight text-ink underline decoration-line decoration-1 underline-offset-4 hover:text-accent hover:decoration-accent sm:text-[26px]"
          >
            {site.contactEmail}
          </a>
          <p className="mt-3 text-[12.5px] leading-relaxed text-ink-soft">
            운영자 · {site.editor.name}
            <br />
            답변 시간 · 평일 10:00–18:00 (주말·공휴일 제외)
          </p>
        </div>

        <section aria-labelledby="topics" className="mt-10">
          <h2 id="topics" className="font-display text-[20px] font-bold text-ink">
            어떤 문의를 보낼 수 있나요
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {topics.map((t) => (
              <div key={t.title} className="border border-line p-5">
                <p className="kicker text-accent">{t.mail}</p>
                <h3 className="mt-1.5 text-[14.5px] font-semibold text-ink">{t.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.75] text-ink-soft">{t.body}</p>
                <a
                  href={`mailto:${site.contactEmail}?subject=${encodeURIComponent(`[데일리펄스] ${t.mail} 문의`)}`}
                  className="mt-3 inline-block text-[11.5px] text-ink underline decoration-line underline-offset-4 hover:text-accent"
                >
                  메일 보내기
                </a>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="how" className="mt-10">
          <h2 id="how" className="font-display text-[20px] font-bold text-ink">
            정정 요청 시 함께 보내 주세요
          </h2>
          <p className="mt-2 text-[13.5px] leading-[1.85] text-ink-soft">
            기사 제목과 주소(링크), 잘못된 부분, 근거 자료를 함께 보내 주시면 확인이 빠릅니다. 근거가 공식 자료라면
            링크나 화면 캡처를 첨부해 주세요. 확인 결과 오류가 맞으면 해당 부분을 수정하고, 글 하단에 수정 일자를
            표시합니다.
          </p>
          <div className="mt-5 rounded-sm bg-paper-dim/60 p-5 text-[12.5px] leading-[1.8] text-ink-soft">
            <p className="font-medium text-ink">보내지 않아도 되는 것</p>
            <p className="mt-1">
              주민등록번호, 계좌번호, 상세 주소 등 민감한 개인정보는 보내지 마세요. 제보 내용에 필요한 범위에서만
              알려 주시면 충분합니다.
            </p>
          </div>
        </section>

        <p className="mt-10 border-t border-line pt-6 text-[12.5px] text-ink-soft">
          사이트 운영과 개인정보 처리에 관한 내용은{" "}
          <Link href="/about" className="link-underline">
            소개
          </Link>
          ,{" "}
          <Link href="/privacy" className="link-underline">
            개인정보처리방침
          </Link>
          ,{" "}
          <Link href="/terms" className="link-underline">
            이용약관
          </Link>
          에서 확인할 수 있습니다.
        </p>
      </div>
    </div>
  );
}
