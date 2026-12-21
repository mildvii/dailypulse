import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "생활 계산 도구 | 데일리펄스",
  description: "자동차세 연납 할인, 연금저축·IRP 남은 한도, 기초연금 소득인정액을 공식 기준으로 직접 계산해 보세요.",
};

const tools = [
  { href: "/tools/car-tax", name: "자동차세 연납 할인 계산기", desc: "배기량과 차령을 넣으면 1월 연납 시 얼마를 아끼는지 보여줍니다.", basis: "지방세법 제127·128조 · 2026년 기준" },
  { href: "/tools/pension-limit", name: "연금저축·IRP 남은 한도 계산기", desc: "올해 넣은 금액을 넣으면 12월 31일까지 얼마를 더 넣어야 공제를 다 받는지 보여줍니다.", basis: "소득세법 제59조의3 · 2026년 기준" },
  { href: "/tools/basic-pension", name: "기초연금 소득인정액 체커", desc: "소득과 재산을 넣으면 2026년 선정기준액 이하인지 판정합니다.", basis: "보건복지부 고시 · 2026년 기준" },
];

export default function ToolsPage() {
  return (
    <main className="shell py-10 sm:py-14">
      <p className="text-[12px] font-semibold tracking-widest text-accent">TOOLS</p>
      <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">생활 계산 도구</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        글에서 본 숫자를 내 숫자로 바꿔 보는 도구입니다. 모든 도구는 법령·기관 공식 기준만 근거로 하고,
        계산식과 기준일을 페이지에 공개합니다. 입력값은 브라우저 안에서만 계산되며 서버로 전송되지 않습니다.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <Link key={t.href} href={t.href} className="block rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-accent">
            <h2 className="text-[17px] font-bold text-ink">{t.name}</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{t.desc}</p>
            <p className="mt-4 text-[12px] text-ink-mute">{t.basis}</p>
            <p className="mt-2 text-[13px] font-semibold text-accent">계산해 보기 →</p>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-[13px] leading-relaxed text-ink-mute">
        도구 결과는 입력값 기준 예상치입니다. 최종 금액과 자격은 관할 기관(지자체·국세청·주민센터) 확인이 우선합니다.
      </p>
    </main>
  );
}
