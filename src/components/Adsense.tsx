"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { site } from "@/config/site";

const hasPublisherId = !site.adsensePublisherId.includes("XXXX");

/** 광고 단위 슬롯 ID가 실제 값인지 (0000000000 플레이스홀더면 광고를 그리지 않음) */
function hasRealSlot(slot: string) {
  return Boolean(slot) && !slot.includes("0000");
}

/**
 * 애드센스 스크립트.
 * 게시자 ID가 실제 값일 때만 로드합니다.
 */
export function AdsenseScript() {
  if (!hasPublisherId) return null;
  return (
    <Script
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsensePublisherId}`}
      crossOrigin="anonymous"
    />
  );
}

/**
 * 본문 하단 광고 지면. 게시자 ID와 광고 단위 슬롯 ID가 모두 실제 값일 때만 표시됩니다.
 * 광고가 없는 동안에는 아무 것도 그리지 않아 '가짜 광고 박스'가 생기지 않습니다.
 */
export function AdSlot({ slot, className = "" }: { slot: string; className?: string }) {
  const pushed = useRef(false);
  const enabled = hasPublisherId && hasRealSlot(slot);

  useEffect(() => {
    if (!enabled || pushed.current) return;
    try {
      const w = window as typeof window & { adsbygoogle?: unknown[] };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
      pushed.current = true;
    } catch {
      /* 스크립트 미로드 시 무시하고 다음 렌더에서 재시도 */
    }
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div className={className} aria-label="광고">
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={site.adsensePublisherId}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
