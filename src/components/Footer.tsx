import Link from "next/link";
import { categories, site } from "@/config/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-line bg-paper-dim/50">
      <div className="shell py-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo compact />
            <p className="mt-4 max-w-sm text-[13.5px] leading-[1.8] text-ink-soft">
              {site.description}
            </p>
            <p className="mt-5 text-[12px] leading-relaxed text-ink-mute">
              발행인 · {site.editor.name}
              <br />
              문의 · <a className="link-underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </p>
          </div>

          <nav aria-label="섹션">
            <h2 className="kicker text-ink-mute">SECTIONS</h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="text-[13.5px] text-ink-soft hover:text-accent">
                    {c.name} <span className="text-[11px] text-ink-mute">{c.nameEn}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/tags" className="text-[13.5px] text-ink-soft hover:text-accent">
                  태그 모아보기
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="사이트 정보">
            <h2 className="kicker text-ink-mute">ABOUT</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/about" className="text-[13.5px] text-ink-soft hover:text-accent">
                  사이트 소개
                </Link>
              </li>
              <li>
                <Link href="/about#principles" className="text-[13.5px] text-ink-soft hover:text-accent">
                  편집 원칙
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[13.5px] text-ink-soft hover:text-accent">
                  문의 / 제휴
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-[13.5px] text-ink-soft hover:text-accent">
                  개인정보처리방침
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[13.5px] text-ink-soft hover:text-accent">
                  이용약관
                </Link>
              </li>
              <li>
                <a href="/rss.xml" className="text-[13.5px] text-ink-soft hover:text-accent">
                  RSS 구독
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[11.5px] leading-relaxed text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.since === year ? year : `${site.since}–${year}`} {site.brand}. All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right">
            본 사이트의 콘텐츠는 정보 제공을 목적으로 하며, 투자·법률·세무 판단의 최종 책임은 이용자에게 있습니다.
            광고는 기사 본문과 구분해 표시합니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
