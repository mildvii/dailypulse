"use client";
import { useMemo, useState } from "react";
import { ToolShell, ResultRow, fmt, inputCls, labelCls } from "@/components/ToolShell";

// 지방세법 제127조(세율)·제128조(연납 공제)·시행령 제125조(이자율 연 5%)·제151조(지방교육세 30%)
// 차령 경감: 차령 3년부터 연 5%씩, 최대 50%(12년 이상)
function calcCarTax(cc: number, ageYears: number, month: number, ev: boolean) {
  const rate = cc <= 1000 ? 80 : cc <= 1600 ? 140 : 200;
  const base = ev ? 100000 : cc * rate;
  const reliefRate = ev ? 0 : Math.min(Math.max(ageYears - 2, 0), 10) * 0.05;
  const annual = base * (1 - reliefRate);
  const days: Record<number, number> = { 1: 334, 3: 275 };
  let deduction = 0;
  if (month === 1 || month === 3) deduction = annual * (days[month] / 365) * 0.05;
  else if (month === 6) deduction = (annual / 2) * 0.05;
  else if (month === 9) deduction = (annual / 2) * (92 / 184) * 0.05;
  const tax = annual - deduction;
  const edu = tax * 0.3;
  return { base, reliefRate, annual, deduction, tax, edu, total: tax + edu, regular: annual * 1.3 };
}

export default function CarTaxPage() {
  const [ev, setEv] = useState(false);
  const [cc, setCc] = useState(1999);
  const [regYear, setRegYear] = useState(2026);
  const [month, setMonth] = useState(1);
  const age = Math.max(2027 - regYear, 0);
  const r = useMemo(() => calcCarTax(cc || 0, age, month, ev), [cc, age, month, ev]);
  return (
    <ToolShell
      kicker="TOOLS · 자동차세"
      title="자동차세 연납 할인 계산기"
      basis="2027년 지방세법 기준 · 2027-01-02 확인 · 비영업용 승용차 전용"
      formula={<>
        <p>연세액 = 배기량 × cc당 세액(1,000cc 이하 80원, 1,600cc 이하 140원, 초과 200원). 전기차 등 그 밖의 승용자동차는 연 100,000원 정액입니다.</p>
        <p>차령 경감 = 차령 3년차부터 연 5%씩, 최대 50%(12년 이상). 전기차는 경감이 없습니다.</p>
        <p>연납 공제 = 연세액 × 잔여일수 ÷ 365 × 이자율 연 5%(1월 334일, 3월 275일). 6월 연납은 제2기분의 5%, 9월은 제2기분 × 92/184 × 5%입니다.</p>
        <p>지방교육세 = 공제 후 자동차세의 30%. 지자체 조례로 세율이 달라질 수 있어 실제 고지서와 다를 수 있습니다.</p>
        <p>2027년 1월 연납 신청·납부 기간은 1월 16일부터 2월 1일까지입니다(1월 31일이 일요일이라 다음 날까지). 공제 이자율은 연 5%로 2026년과 같고, 1월 연납 실효 공제율은 연세액의 약 4.58%입니다.</p>
      </>}
      sources={[
        { label: "국가법령정보센터 지방세법 제127·128·151조", url: "https://www.law.go.kr/법령/지방세법" },
        { label: "위택스 자동차세 안내", url: "https://www.wetax.go.kr" },
      ]}
      related={[{ label: "경제·생활 글 더 보기", href: "/category/economy" }]}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>차량 구분</label>
          <select className={inputCls} value={ev ? "ev" : "ice"} onChange={(e) => setEv(e.target.value === "ev")}>
            <option value="ice">비영업용 승용 (내연기관·하이브리드)</option>
            <option value="ev">전기차 등 그 밖의 승용</option>
          </select>
        </div>
        {!ev && (
          <div>
            <label className={labelCls}>배기량 (cc)</label>
            <input type="number" className={inputCls} value={cc} min={0} onChange={(e) => setCc(Number(e.target.value))} />
          </div>
        )}
        <div>
          <label className={labelCls}>최초 등록연도</label>
          <input type="number" className={inputCls} value={regYear} min={1990} max={2027} onChange={(e) => setRegYear(Number(e.target.value))} />
        </div>
        <div>
          <label className={labelCls}>연납 신청 월</label>
          <select className={inputCls} value={month} onChange={(e) => setMonth(Number(e.target.value))}>
            <option value={1}>1월 (2027년 1월 16일~2월 1일)</option>
            <option value={3}>3월</option>
            <option value={6}>6월</option>
            <option value={9}>9월</option>
          </select>
        </div>
      </div>
      <div className="mt-6">
        <ResultRow label="연간 자동차세 (경감 후)" value={fmt(r.annual)} />
        <ResultRow label="연납 공제액" value={"-" + fmt(r.deduction)} />
        <ResultRow label="지방교육세 (30%)" value={fmt(r.edu)} />
        <ResultRow label="연납 실납부액" value={fmt(r.total)} strong />
        <ResultRow label="정기분(6·12월) 합계 대비 절감" value={fmt(r.regular - r.total)} />
      </div>
    </ToolShell>
  );
}
