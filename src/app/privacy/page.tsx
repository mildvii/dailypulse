import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description:
    "데일리펄스의 개인정보처리방침입니다. 수집하는 정보, 쿠키와 광고(구글 애드센스) 사용, 이용자의 권리와 문의 방법을 안내합니다.",
  alternates: { canonical: "/privacy" },
};

const EFFECTIVE_DATE = "2026년 12월 4일";

export default function PrivacyPage() {
  return (
    <div className="shell py-12">
      <div className="mx-auto max-w-reading">
        <header className="border-b border-ink/80 pb-6">
          <p className="kicker text-accent">POLICY</p>
          <h1 className="mt-2 font-display text-display-lg font-extrabold text-ink">개인정보처리방침</h1>
          <p className="mt-3 text-[13px] text-ink-mute">시행일: {EFFECTIVE_DATE}</p>
        </header>

        <div className="article-body mt-8">
          <p>
            {site.brand}(이하 &lsquo;사이트&rsquo;)는 이용자의 개인정보를 소중하게 생각하며, 관련 법령을 준수합니다. 본
            방침은 사이트가 어떤 정보를 어떤 목적으로 처리하는지, 이용자가 어떤 권리를 가지는지를 설명합니다.
          </p>

          <h2>1. 수집하는 개인정보 항목</h2>
          <p>
            사이트는 회원가입 기능을 운영하지 않으며, 기사를 읽기 위해 이름·주민등록번호·주소·전화번호를 입력받지
            않습니다. 다만 다음의 경우에 한해 최소한의 정보가 처리될 수 있습니다.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>구분</th>
                  <th>항목</th>
                  <th>수집 방법</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>문의·제보</td>
                  <td>이메일 주소, 문의 내용</td>
                  <td>이용자가 이메일로 보낸 경우</td>
                </tr>
                <tr>
                  <td>자동 수집</td>
                  <td>접속 기록, 브라우저·기기 정보, 방문 페이지</td>
                  <td>쿠키 및 웹 서버 로그</td>
                </tr>
                <tr>
                  <td>광고</td>
                  <td>광고 식별을 위한 쿠키 정보</td>
                  <td>제3자 광고 사업자(구글 등)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>2. 개인정보의 이용 목적</h2>
          <ul>
            <li>문의·제보에 대한 답변 및 오류 정정</li>
            <li>사이트 이용 현황 파악과 콘텐츠 개선</li>
            <li>이용자에게 관련성 높은 광고를 표시</li>
            <li>서비스 장애 대응 및 보안 유지</li>
          </ul>

          <h2>3. 보유 및 이용 기간</h2>
          <p>
            문의 이메일은 답변이 완료된 날로부터 1년간 보관한 뒤 파기합니다. 자동 수집되는 접속 기록은 서비스 운영에
            필요한 기간 동안만 보관하며, 목적이 달성되면 지체 없이 삭제합니다. 관계 법령에 따라 보존이 필요한 경우에는
            해당 기간 동안 보관합니다.
          </p>

          <h2>4. 쿠키(Cookie)의 사용</h2>
          <p>
            쿠키는 이용자가 웹사이트를 방문할 때 브라우저에 저장되는 작은 텍스트 파일입니다. 사이트는 다음 목적으로
            쿠키를 사용합니다.
          </p>
          <ul>
            <li>이용자의 화면 설정과 방문 기록에 따른 편의 제공</li>
            <li>방문 수와 인기 기사 파악 등 통계적 분석</li>
            <li>광고의 노출 횟수 제한과 광고 효과 측정</li>
          </ul>
          <p>
            이용자는 브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수 있습니다. 다만 쿠키를 차단하면 일부 기능
            이용에 불편이 생길 수 있습니다.
          </p>

          <h2>5. 제3자 광고 및 구글 애드센스</h2>
          <p>
            사이트는 구글(Google LLC)의 광고 서비스인 구글 애드센스를 사용할 수 있습니다. 구글을 포함한 제3자 광고
            사업자는 이용자가 이 사이트 또는 다른 사이트를 방문한 기록을 바탕으로 광고를 표시하기 위해 쿠키를 사용할
            수 있습니다.
          </p>
          <ul>
            <li>
              구글의 광고 쿠키 사용에 대한 자세한 내용은{" "}
              <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">
                구글 광고 정책
              </a>
              에서 확인할 수 있습니다.
            </li>
            <li>
              이용자는{" "}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
                구글 광고 설정
              </a>
              에서 맞춤 광고를 해제할 수 있습니다.
            </li>
            <li>
              제3자 광고 사업자의 쿠키 사용을 한 번에 거부하려면{" "}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
                aboutads.info
              </a>
              를 이용할 수 있습니다.
            </li>
          </ul>
          <p>
            사이트는 이용자의 개인정보를 광고 사업자에게 직접 판매하지 않습니다. 광고는 기사 본문과 구분해 표시하며,
            광고 내용에 대한 책임은 해당 광고주에게 있습니다.
          </p>

          <h2>6. 제3자 제공 및 처리 위탁</h2>
          <p>
            사이트는 원칙적으로 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 다음의 경우에는 예외로 합니다.
          </p>
          <ul>
            <li>이용자가 사전에 동의한 경우</li>
            <li>법령에 따라 수사기관 등이 적법한 절차로 요청한 경우</li>
            <li>서비스 운영을 위해 호스팅·통계 도구 사업자에게 처리를 위탁하는 경우(위탁 시 개인정보 보호 의무 준수)</li>
          </ul>

          <h2>7. 이용자의 권리</h2>
          <p>
            이용자는 언제든지 자신의 개인정보에 대한 열람, 정정, 삭제를 요청할 수 있습니다. 이메일로 요청하시면 본인
            확인 후 지체 없이 처리합니다. 쿠키에 관한 권리는 브라우저 설정에서 직접 행사할 수 있습니다.
          </p>

          <h2>8. 개인정보의 안전성 확보 조치</h2>
          <p>
            사이트는 개인정보가 분실·유출·변조되지 않도록 접근 권한 최소화, 전송 구간 암호화(HTTPS) 등의 조치를
            취하고 있습니다. 다만 인터넷을 통한 전송에는 완전한 안전을 보장할 수 없다는 점을 이해해 주시기 바랍니다.
          </p>

          <h2>9. 만 14세 미만 아동의 개인정보</h2>
          <p>
            사이트는 만 14세 미만 아동을 대상으로 개인정보를 수집하지 않습니다. 아동의 정보가 수집된 사실을 발견하면
            즉시 삭제하겠습니다.
          </p>

          <h2>10. 방침의 변경</h2>
          <p>
            본 방침은 법령이나 서비스 변경에 따라 개정될 수 있습니다. 중요한 변경이 있을 때는 사이트 공지 또는 본
            페이지를 통해 시행일과 변경 내용을 안내합니다.
          </p>

          <h2>11. 문의처</h2>
          <p>
            개인정보 처리에 관한 문의, 열람·정정·삭제 요청은 아래로 보내 주시기 바랍니다.
          </p>
          <ul>
            <li>운영자: {site.editor.name}</li>
            <li>
              이메일:{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </li>
          </ul>
          <p>
            본 방침과 관련한 자세한 안내는{" "}
            <Link href="/terms">이용약관</Link> 및 <Link href="/contact">문의 페이지</Link>에서도 확인할 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
}
