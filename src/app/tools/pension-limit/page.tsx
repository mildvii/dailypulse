"use client";
import { useMemo, useState } from "react";
import { ToolShell, ResultRow, fmt, inputCls, labelCls } from "@/components/ToolShell";

// 소득세법 제59조의3: 연금저축 600만원, 퇴직연금 합산 900만원 한도
// 공제율: 총급여 5,500만원(종합소득금액 4,500만원) 이하 15%, 초과 12% (+지방소득세 10%)
export function calcPension(salary: number, savings: number, irp: number) {
  const rate = salary <= 55000000 ? 0.15 : 0.12;
  const eligible = Math.min(Math.min(savings, 6000000) + irp, 9000000);
  const remaining = 9000000 - eligible;
  const savingsRoom = Math.max(0, Math.min(6000000 - savings, remaining));
  return {
    rate, eligible, remaining, savingsRoom,
    credit: eligible * rate * 1.1,
    maxCredit: 9000000 * rate * 1.1,
    extraCredit: remaining * rate * 1.1,
  };
}

export default function PensionPage() {
  const [salary, setSalary] = useState(5000);
  const [savings, setSavings] = useState(300);
  const [irp, setIrp] = useState(0);
  const r = useMemo(() => calcPension(salary * 10000, savings * 10000, irp * 10000), [salary, savings, irp]);
  return (
    <ToolShell
      kicker="TOOLS · 연금 세액공제"
      title="연금저축·IRP 남은 한도 계산기"
      basis="2026년 납입분 기준 · 2026-12-21 확인 · 올해분은 12월 31일까지 납입"
      formula={<>
        <p>공제 대상 금액 = min(연금저축 납입액, 600만 원) + IRP 등 퇴직연금 납입액, 합산 최대 900만 원.</p>
        <p>공제율 = 총급여 5,500만 원(종합소득금액 4,500만 원) 이하 15%, 초과 12%. 지방소득세 10%를 더한 체감 환급률은 16.5%와 13.2%입니다.</p>
        <p>남은 한도 = 900만 원 − 현재 공제 대상 금액. 연금저축만으로 채울 수 있는 금액은 600만 원 한도 안에서 계산합니다.</p>
        <p>ISA 만기 전환 추가 한도(최대 300만 원)는 이 계산기에 포함하지 않았습니다.</p>
      </>}
      sources={[
        { label: "국가법령정보센터 소득세법 제59조의3", url: "https://www.law.go.kr/법령/소득세법" },
        { label: "국세청 연금계좌 세액공제 안내", url: "https://www.nts.go.kr" },
      ]}
      related={[{ label: "경제·생활 글 더 보기", href: "/category/economy" }]}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelCls}>총급여 (만원)</label>
          <input type="number" className={inputCls} value={salary} min={0} onChange={(e) => setSalary(Number(e.target.value))} />
        </div>
        <div>
          <label className={labelCls}>올해 연금저축 납입액 (만원)</label>
          <input type="number" className={inputCls} value={savings} min={0} onChange={(e) => setSavings(Number(e.target.value))} />
        </div>
        <div>
          <label className={labelCls}>올해 IRP 납입액 (만원)</label>
          <input type="number" className={inputCls} value={irp} min={0} onChange={(e) => setIrp(Number(e.target.value))} />
        </div>
      </div>
      <div className="mt-6">
        <ResultRow label={`적용 공제율 (지방세 포함 ${(r.rate * 110).toFixed(1)}%)`} value={`${(r.rate * 100).toFixed(0)}%`} />
        <ResultRow label="현재 공제 대상 금액" value={fmt(r.eligible)} />
        <ResultRow label="현재 예상 세액공제 (지방세 포함)" value={fmt(r.credit)} />
        <ResultRow label="남은 한도 (12월 31일까지 추가 납입 가능)" value={fmt(r.remaining)} strong />
        <ResultRow label="그중 연금저축으로 채울 수 있는 금액" value={fmt(r.savingsRoom)} />
        <ResultRow label="한도를 다 채우면 늘어나는 공제액" value={fmt(r.extraCredit)} />
        <ResultRow label="최대 세액공제 (900만 원 채울 때)" value={fmt(r.maxCredit)} />
      </div>
    </ToolShell>
  );
}
