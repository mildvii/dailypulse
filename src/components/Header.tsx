"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories, site } from "@/config/site";
import { Logo } from "./Logo";

const today = () =>
  new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(new Date());

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dateLabel, setDateLabel] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setDateLabel(today());
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/80 ${
        scrolled ? "shadow-[0_1px_12px_rgba(21,24,26,0.06)]" : ""
      }`}
    >
      {/* 상단 스트립 */}
      <div className="hidden border-b border-line/70 bg-paper-dim/40 md:block">
        <div className="shell flex h-9 items-center justify-between text-[11.5px] text-ink-mute">
          <p className="tracking-tight">
            {dateLabel || "2026년 12월 4일 금요일"} · <span className="text-ink/60">오늘의 흐름을 5분에</span>
          </p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-accent">
              편집 원칙
            </Link>
            <span className="text-line">|</span>
            <a href={`mailto:${site.contactEmail}`} className="hover:text-accent">
              {site.contactEmail}
            </a>
          </div>
        </div>
      </div>

      {/* 마스트헤드 */}
      <div className="shell flex h-[62px] items-center justify-between gap-4 sm:h-[74px]">
        <div className="flex items-center gap-3">
          <Logo />
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/search"
            aria-label="기사 검색"
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper-dim hover:text-ink"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
              <path d="m16.5 16.5 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-paper-dim lg:hidden"
          >
            <span className="relative block h-[13px] w-[20px]">
              <span
                className={`absolute left-0 block h-[1.6px] w-full bg-current transition-transform duration-300 ${
                  open ? "top-[6px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] block h-[1.6px] w-full bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-[1.6px] w-full bg-current transition-transform duration-300 ${
                  open ? "top-[6px] -rotate-45" : "top-[12px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* 데스크톱 내비게이션 */}
      <nav aria-label="주요 섹션" className="hidden border-t border-line/80 lg:block">
        <div className="shell flex h-11 items-center justify-between">
          <ul className="flex items-center gap-7">
            <li>
              <Link
                href="/"
                className={`relative flex h-11 items-center text-[13.5px] font-medium transition-colors ${
                  isActive("/") ? "text-accent" : "text-ink-soft hover:text-ink"
                }`}
              >
                홈
              </Link>
            </li>
            <li>
              <Link
                href="/tools"
                className={`relative flex h-11 items-center gap-1.5 text-[13.5px] font-medium transition-colors ${
                  isActive("/tools") ? "text-accent" : "text-ink-soft hover:text-ink"
                }`}
              >
                도구
                <span className="text-[10px] font-normal tracking-wide text-ink-mute">TOOLS</span>
                {isActive("/tools") && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" />
                )}
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/category/${c.slug}`}
                  className={`relative flex h-11 items-center gap-1.5 text-[13.5px] font-medium transition-colors ${
                    isActive(`/category/${c.slug}`) ? "text-accent" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {c.name}
                  <span className="text-[10px] font-normal tracking-wide text-ink-mute">{c.nameEn}</span>
                  {isActive(`/category/${c.slug}`) && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex items-center gap-5 text-[12.5px] text-ink-mute">
            <li>
              <Link href="/about" className={`hover:text-accent ${isActive("/about") ? "text-accent" : ""}`}>
                소개
              </Link>
            </li>
            <li>
              <Link href="/contact" className={`hover:text-accent ${isActive("/contact") ? "text-accent" : ""}`}>
                문의
              </Link>
            </li>
            <li>
              <Link
                href="/tags"
                className={`hover:text-accent ${isActive("/tags") ? "text-accent" : ""}`}
              >
                태그
              </Link>
            </li>
          </ul>
        </div>
      </nav>

    </header>

      {/* 모바일 메뉴 — 헤더 밖에 두어 fixed 위치가 헤더에 갇히지 않게 한다 */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-x-0 top-[62px] bottom-0 z-40 overflow-y-auto border-t border-line bg-paper px-5 pb-16 pt-4 transition-all duration-300 lg:hidden sm:top-[74px] ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="모바일 섹션">
          <ul className="divide-y divide-line">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/category/${c.slug}`}
                  className="flex items-baseline justify-between py-4"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-display text-[19px] font-bold tracking-tight text-ink">{c.name}</span>
                  <span className="kicker text-ink-mute">{c.nameEn}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-3 text-[14px] text-ink-soft">
            <li>
              <Link href="/tools" onClick={() => setOpen(false)}>
                생활 계산 도구
              </Link>
            </li>
            <li>
              <Link href="/about" onClick={() => setOpen(false)}>
                사이트 소개 · 편집 원칙
              </Link>
            </li>
            <li>
              <Link href="/contact" onClick={() => setOpen(false)}>
                문의하기
              </Link>
            </li>
            <li>
              <Link href="/tags" onClick={() => setOpen(false)}>
                태그 모아보기
              </Link>
            </li>
            <li>
              <Link href="/privacy" onClick={() => setOpen(false)}>
                개인정보처리방침
              </Link>
            </li>
          </ul>
          <p className="mt-8 text-[12px] leading-relaxed text-ink-mute">
            {site.tagline}
            <br />
            {site.contactEmail}
          </p>
        </nav>
      </div>
    </>
  );
}
