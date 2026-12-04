import Script from "next/script";
import { site } from "@/config/site";

/**
 * 애드센스 스크립트.
 * site.adsensePublisherId 가 실제 게시자 ID로 교체되기 전에는 아무것도 렌더링하지 않습니다.
 * (승인 전 불필요한 외부 요청·콘솔 오류를 만들지 않기 위함)
 */
export function AdsenseScript() {
  if (site.adsensePublisherId.includes("XXXX")) return null;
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
 * 본문 하단 광고 지면. 게시자 ID가 채워진 뒤에만 실제 광고가 표시됩니다.
 * 광고가 없는 동안에는 아무 것도 그리지 않아 '가짜 광고 박스'가 생기지 않습니다.
 */
export function AdSlot({ slot, className = "" }: { slot: string; className?: string }) {
  if (site.adsensePublisherId.includes("XXXX")) return null;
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
