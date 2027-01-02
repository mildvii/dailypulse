"use client";
import { useMemo, useState } from "react";
import { ToolShell, ResultRow, fmt, inputCls, labelCls } from "@/components/ToolShell";

// 소득세법 제59조의3(2027-01-01 시행, 법률 제22151호): 연금저축 600만원, 퇴직연금 합산 900만원 한도
// 공제율: 총급여 5,500만원(종합소득금액 4,500만원) 이하 15%, 초과 12% (+지방소득세 10%)
// 2027년 신설: 청년의 퇴직연금계좌(IRP 등) 납입액은 소득과 관계없이 15% (청년 세부 기준은 시행령 확인 필요)
function calcPension(salary: number, savings: number, irp: number, youth: boolean) {
  const rate = salary <= 55000000 ? 0.15 : 0.12;
  const irpRate = youth ? Math.max(rate, 0.15) : rate;
  const savingsEligible = Math.min(savings, 6000000);
  const irpEligible = Math.min(irp, 9000000 - savingsEligible);
  const eligible = savingsEligible + irpEligible;
  const remaining = 9000000 - eligible;
  const savingsRoom = Math.max(0, Math.min(6000000 - savings, remaining));
  const credit = (savingsEligible * rate + irpEligible * irpRate) * 1.1;
  const extraCredit = remaining * irpRate * 1.1;
  return {
    rate, irpRate, eligible, remaining, savingsRoom,
    credit,
    maxCredit: credit + extraCredit,
    extraCredit,
  };
}

export default function PensionPage() {
  const [salary, setSalary] = useState(5000);
  const [savings, setSavings] = useState(300);
  const [irp, setIrp] = useState(0);
  const [youth, setYouth] = useState(false);
  const r = useMemo(() => calcPension(salary * 10000, savings * 10000, irp * 10000, youth), [salary, savings, irp, youth]);
  return (
    <ToolShell
      kicker="TOOLS · 연금 세액공제"
      title="연금저축·IRP 남은 한도 계산기"
      basis="2027년 납입분 기준 · 2027-01-02 확인 · 올해분은 12월 31일까지 납입"
      formula={<>
        <p>공제 대상 금액 = min(연금저축 납입액, 600만 원) + IRP 등 퇴직연금 납입액, 합산 최대 900만 원.</p>
        <p>공제율 = 총급여 5,500만 원(종합소득금액 4,500만 원) 이하 15%, 초과 12%. 지방소득세 10%를 더한 체감 환급률은 16.5%와 13.2%입니다.</p>
        <p>남은 한도 = 900만 원 − 현재 공제 대상 금액. 연금저축만으로 채울 수 있는 금액은 600만 원 한도 안에서 계산합니다.</p>
        <p>2027년부터 청년이 퇴직연금계좌(IRP 등)에 넣은 돈은 소득과 관계없이 15% 공제율이 적용됩니다(연금저축은 종전 공제율). 청년의 세부 기준은 시행령으로 정해지므로 해당 여부는 국세청 안내로 확인하세요. 한도 600만·900만 원과 소득 기준선은 2026년과 같습니다.</p>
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
        <div>
          <label className={labelCls}>청년 IRP 우대 해당 여부</label>
          <select className={inputCls} value={youth ? "youth" : "no"} onChange={(e) => setYouth(e.target.value === "youth")}>
            <option value="no">해당 없음</option>
            <option value="youth">청년 해당 (IRP 15% 적용)</option>
          </select>
        </div>
      </div>
      <div className="mt-6">
        <ResultRow label={`적용 공제율 (연금저축 ${(r.rate * 100).toFixed(0)}% · IRP ${(r.irpRate * 100).toFixed(0)}%, 지방세 별도)`} value={`${(r.rate * 100).toFixed(0)}% / ${(r.irpRate * 100).toFixed(0)}%`} />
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
