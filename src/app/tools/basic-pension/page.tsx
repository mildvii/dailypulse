"use client";
import { useMemo, useState } from "react";
import { ToolShell, ResultRow, fmt, inputCls, labelCls } from "@/components/ToolShell";

// 최신 공식 고시(2026년) 보건복지부 기준: 선정기준액 단독 247만원, 부부 395.2만원
// 2027-01-02 확인 시점에 2027년 선정기준액·기준연금액 고시는 아직 확인되지 않아 2026년 고시값 적용
// 소득평가액 = 0.7×(근로소득-116만원)+기타소득 (부부는 각자 근로소득 공제)
// 재산환산 = {(일반재산-기본재산공제)+(금융재산-2,000만원)-부채}×연4%÷12
const BASIC: Record<string, number> = { city: 135000000, mid: 85000000, rural: 72500000 };
function calcBasicPension(couple: boolean, labor1: number, labor2: number, other: number,
  general: number, financial: number, debt: number, region: string) {
  const laborEval = (x: number) => 0.7 * Math.max(x - 1160000, 0);
  const incomeEval = laborEval(labor1) + (couple ? laborEval(labor2) : 0) + other;
  const assetBase = Math.max(general - BASIC[region], 0) + Math.max(financial - 20000000, 0) - debt;
  const assetEval = Math.max(assetBase, 0) * 0.04 / 12;
  const total = incomeEval + assetEval;
  const limit = couple ? 3952000 : 2470000;
  return { incomeEval, assetEval, total, limit, eligible: total <= limit, diff: limit - total };
}

export default function BasicPensionPage() {
  const [couple, setCouple] = useState(false);
  const [labor1, setLabor1] = useState(0);
  const [labor2, setLabor2] = useState(0);
  const [other, setOther] = useState(30);
  const [general, setGeneral] = useState(10000);
  const [financial, setFinancial] = useState(3000);
  const [debt, setDebt] = useState(0);
  const [region, setRegion] = useState("city");
  const r = useMemo(() => calcBasicPension(couple, labor1 * 10000, labor2 * 10000, other * 10000,
    general * 10000, financial * 10000, debt * 10000, region),
    [couple, labor1, labor2, other, general, financial, debt, region]);
  const num = (label: string, v: number, set: (n: number) => void) => (
    <div>
      <label className={labelCls}>{label}</label>
      <input type="number" className={inputCls} value={v} min={0} onChange={(e) => set(Number(e.target.value))} />
    </div>
  );
  return (
    <ToolShell
      kicker="TOOLS · 기초연금"
      title="기초연금 소득인정액 체커"
      basis="2027-01-02 확인 · 2027년 고시 전이라 최신 공식 고시인 2026년 기준 적용 · 만 65세 이상 대상"
      formula={<>
        <p>소득인정액 = 월 소득평가액 + 재산의 월 소득환산액. 2027년 선정기준액·기준연금액은 2027년 1월 2일 확인 시점에 아직 고시가 확인되지 않아, 최신 공식 고시인 2026년 기준(단독가구 월 247만 원, 부부가구 월 395만 2,000원 이하)을 적용합니다. 2027년 고시가 나오면 이 체커도 갱신합니다.</p>
        <p>월 소득평가액 = 0.7 × (근로소득 − 116만 원) + 기타소득(국민연금 등). 부부가구는 부부 각자의 근로소득에서 각각 공제합니다.</p>
        <p>재산 환산액 = {"{(일반재산 − 기본재산공제) + (금융재산 − 2,000만 원) − 부채} × 연 4% ÷ 12"}. 기본재산공제는 대도시 1억 3,500만 원, 중소도시 8,500만 원, 농어촌 7,250만 원입니다.</p>
        <p>고급자동차·회원권 가액, 국민연금 연계 감액, 부부 감액(20%)은 이 체커에 포함하지 않았습니다. 최신 공식 고시인 2026년 기준연금액(최대)은 월 34만 9,700원입니다.</p>
      </>}
      sources={[
        { label: "보건복지부 기초연금 누리집", url: "https://basicpension.mohw.go.kr" },
        { label: "정부24 기초연금 민원 안내", url: "https://www.gov.kr" },
      ]}
      related={[{ label: "심층 가이드 글 더 보기", href: "/category/guide" }]}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>가구 유형</label>
          <select className={inputCls} value={couple ? "couple" : "single"} onChange={(e) => setCouple(e.target.value === "couple")}>
            <option value="single">단독가구</option>
            <option value="couple">부부가구</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>거주 지역</label>
          <select className={inputCls} value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="city">대도시 (특별시·광역시 구, 특례시)</option>
            <option value="mid">중소도시 (도의 시, 세종)</option>
            <option value="rural">농어촌 (도의 군)</option>
          </select>
        </div>
        {num("본인 월 근로소득 (만원)", labor1, setLabor1)}
        {couple && num("배우자 월 근로소득 (만원)", labor2, setLabor2)}
        {num("기타 월소득 · 국민연금 등 (만원)", other, setOther)}
        {num("일반재산 · 주택·보증금 등 (만원)", general, setGeneral)}
        {num("금융재산 · 예금·주식 등 (만원)", financial, setFinancial)}
        {num("부채 (만원)", debt, setDebt)}
      </div>
      <div className="mt-6">
        <ResultRow label="월 소득평가액" value={fmt(r.incomeEval)} />
        <ResultRow label="재산 월 소득환산액" value={fmt(r.assetEval)} />
        <ResultRow label="월 소득인정액" value={fmt(r.total)} strong />
        <ResultRow label={`선정기준액 (${couple ? "부부" : "단독"})`} value={fmt(r.limit)} />
        <ResultRow label={r.eligible ? "판정: 기준 이하 (대상 가능)" : "판정: 기준 초과"} value={r.eligible ? `여유 ${fmt(r.diff)}` : `초과 ${fmt(-r.diff)}`} strong />
      </div>
    </ToolShell>
  );
}
