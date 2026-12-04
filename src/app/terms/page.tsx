import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "이용약관",
  description: "데일리펄스 이용약관입니다. 콘텐츠 저작권, 이용자의 의무, 광고와 면책 사항을 안내합니다.",
  alternates: { canonical: "/terms" },
};

const EFFECTIVE_DATE = "2026년 12월 4일";

export default function TermsPage() {
  return (
    <div className="shell py-12">
      <div className="mx-auto max-w-reading">
        <header className="border-b border-ink/80 pb-6">
          <p className="kicker text-accent">POLICY</p>
          <h1 className="mt-2 font-display text-display-lg font-extrabold text-ink">이용약관</h1>
          <p className="mt-3 text-[13px] text-ink-mute">시행일: {EFFECTIVE_DATE}</p>
        </header>

        <div className="article-body mt-8">
          <h2>제1조 (목적)</h2>
          <p>
            본 약관은 {site.brand}(이하 &lsquo;사이트&rsquo;)가 제공하는 콘텐츠와 서비스의 이용 조건 및 절차,
            사이트와 이용자의 권리·의무를 정하는 것을 목적으로 합니다.
          </p>

          <h2>제2조 (용어의 정의)</h2>
          <ul>
            <li>&lsquo;사이트&rsquo;란 데일리펄스가 운영하는 웹사이트와 그에 부수하는 서비스를 말합니다.</li>
            <li>&lsquo;콘텐츠&rsquo;란 사이트가 작성·편집해 게시하는 기사, 이미지, 표, 자료 일체를 말합니다.</li>
            <li>&lsquo;이용자&rsquo;란 사이트에 접속해 콘텐츠를 열람하는 사람을 말합니다.</li>
          </ul>

          <h2>제3조 (약관의 효력과 변경)</h2>
          <p>
            본 약관은 사이트에 게시함으로써 효력이 발생합니다. 사이트는 필요한 경우 약관을 변경할 수 있으며, 변경 시
            시행일과 주요 내용을 사이트에 공지합니다. 변경된 약관에 동의하지 않는 이용자는 이용을 중단할 수 있습니다.
          </p>

          <h2>제4조 (콘텐츠의 저작권)</h2>
          <p>
            사이트가 작성한 콘텐츠의 저작권은 사이트에 있습니다. 이용자는 콘텐츠를 개인적인 범위에서 자유롭게 읽고
            인용할 수 있습니다. 다만 다음 행위는 사전 허락 없이 할 수 없습니다.
          </p>
          <ul>
            <li>콘텐츠의 전부 또는 상당 부분을 복제·배포하는 행위</li>
            <li>콘텐츠를 수정하거나 편집해 마치 다른 저작물인 것처럼 게시하는 행위</li>
            <li>자동화된 수단으로 콘텐츠를 대량 수집하는 행위</li>
            <li>출처를 표시하지 않고 인용하는 행위</li>
          </ul>
          <p>
            짧게 인용할 때는 출처(사이트명과 기사 링크)를 밝혀 주시기 바랍니다. 인용 문의는{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>로 보내 주세요.
          </p>

          <h2>제5조 (이용자의 의무)</h2>
          <p>이용자는 사이트를 이용하면서 다음 행위를 해서는 안 됩니다.</p>
          <ul>
            <li>사이트의 정상적인 운영을 방해하는 행위</li>
            <li>타인의 개인정보를 수집하거나 유포하는 행위</li>
            <li>허위 사실을 유포하거나 명예를 훼손하는 행위</li>
            <li>관련 법령을 위반하는 행위</li>
          </ul>

          <h2>제6조 (광고의 게재)</h2>
          <p>
            사이트는 운영 비용을 충당하기 위해 제3자 광고를 게재할 수 있습니다. 광고는 기사 본문과 구분해 표시하며,
            광고의 내용과 거래에 대한 책임은 해당 광고주에게 있습니다. 이용자가 광고를 통해 이동한 외부 사이트의
            이용약관과 개인정보처리방침은 해당 사이트의 것을 따릅니다.
          </p>

          <h2>제7조 (정보의 정확성과 면책)</h2>
          <p>
            사이트는 정확한 정보를 제공하기 위해 노력하지만, 제도·요금·정책은 변경될 수 있으며 모든 내용의 완전성과
            최신성을 보장하지는 않습니다. 콘텐츠는 일반적인 정보 제공을 목적으로 하며, 투자·법률·세무·의료 등
            전문적 판단을 대체하지 않습니다. 이용자가 콘텐츠를 근거로 내린 결정과 그 결과에 대한 책임은 이용자에게
            있습니다.
          </p>
          <p>
            사이트는 천재지변, 서버 장애, 통신 두절 등 불가항력으로 인한 서비스 중단에 대해 책임을 지지 않습니다.
          </p>

          <h2>제8조 (외부 링크)</h2>
          <p>
            사이트는 참고 자료로 외부 사이트를 연결할 수 있습니다. 외부 사이트의 콘텐츠와 서비스는 사이트가 운영하지
            않으며, 해당 사이트의 이용 조건을 따라야 합니다.
          </p>

          <h2>제9조 (개인정보의 보호)</h2>
          <p>
            이용자의 개인정보는 관련 법령과 사이트의{" "}
            <Link href="/privacy">개인정보처리방침</Link>에 따라 처리됩니다.
          </p>

          <h2>제10조 (분쟁의 해결)</h2>
          <p>
            본 약관과 관련한 분쟁은 대한민국 법률을 준거법으로 하며, 당사자 간 협의로 해결합니다. 협의가 어려운
            경우에는 관련 법령이 정한 절차에 따릅니다.
          </p>

          <h2>제11조 (문의)</h2>
          <p>
            약관에 관한 문의는 아래로 보내 주시기 바랍니다.
            <br />
            운영자: {site.editor.name} · 이메일:{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </p>
        </div>
      </div>
    </div>
  );
}
