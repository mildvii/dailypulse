# 데일리펄스 (DailyPulse)

테크·AI, 경제·생활, 트렌드·문화, 심층 가이드를 다루는 디지털 매거진입니다.
Next.js (App Router) + TypeScript + Tailwind CSS로 만들었고, **모든 페이지가 빌드 시점에 정적으로 생성**됩니다.

---

## 1. 빠른 시작

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드 (SSG)
npm run start    # 빌드 결과 실행
```

요구 사항: Node.js 20 이상, npm 10 이상.

## 2. 폴더 구조

```
dailypulse/
├─ content/posts/          # 기사 원본 (Markdown) — 일일 발행은 여기에 파일 추가
├─ public/
│  ├─ ads.txt              # 애드센스 게시자 ID (배포 전 교체)
│  └─ og-image.png         # 기본 공유 이미지 (1200×630)
├─ scripts/new-post.mjs    # 새 기사 파일 생성 스크립트
└─ src/
   ├─ app/
   │  ├─ layout.tsx        # 공통 헤더·푸터·메타데이터·웹사이트 JSON-LD
   │  ├─ page.tsx          # 홈 (히어로 + 최신 + 4개 섹션 + 편집부 노트)
   │  ├─ posts/[slug]/     # 기사 상세 (목차, 관련 기사, Article JSON-LD)
   │  ├─ category/[slug]/  # 섹션 목록
   │  ├─ tags/             # 태그 모아보기
   │  ├─ search/           # 클라이언트 검색
   │  ├─ about/ privacy/ terms/ contact/
   │  ├─ sitemap.ts        # /sitemap.xml 자동 생성
   │  ├─ robots.ts         # /robots.txt 자동 생성
   │  ├─ icon.svg          # 파비콘
   │  └─ not-found.tsx
   ├─ components/          # Header, Footer, PostCard, Cover, Toc, ShareBar, Adsense
   ├─ config/site.ts       # ★ 브랜드·도메인·연락처·애드센스 ID 설정
   └─ lib/posts.ts         # Markdown 파싱, 목차 추출, 읽기 시간 계산
```

## 3. 기사 추가하기 (매일 발행)

### 방법 A — 스크립트

```bash
npm run new-post -- --slug ai-trend-2027 --title "2027년 AI 트렌드" --category tech
```

`content/posts/ai-trend-2027.md` 파일이 만들어집니다. 본문을 채우고 저장하면 끝입니다.

### 방법 B — 직접 파일 작성

`content/posts/새-기사.md` 파일을 만들고 아래 형식으로 작성합니다.

```markdown
---
title: "기사 제목"
description: "검색 결과와 목록에 노출되는 1~2문장 요약"
date: "2026-12-05"
category: "tech"          # tech | economy | trend | guide
tags: ["AI", "생산성"]
author: "데일리펄스 편집부"
featured: false            # true 이면 홈 히어로에 노출
---

본문 첫 문단…

## 소제목

본문…
```

- `date`는 `YYYY-MM-DD` 형식이며, 최신순으로 자동 정렬됩니다.
- `featured: true`인 글이 홈 히어로에 올라갑니다. 없으면 가장 최근 글이 사용됩니다.
- 표(`| a | b |`), 목록, 인용(`>`), 이미지, 코드 블록을 지원합니다.
- `##` / `###` 제목으로 목차가 자동 생성됩니다.
- 파일명이 URL이 됩니다: `content/posts/ai-trend-2027.md` → `/posts/ai-trend-2027`

> 파일을 추가한 뒤 `npm run build`가 자동으로 sitemap·정적 페이지를 다시 생성합니다.
> Vercel에 GitHub를 연결해 두면 **commit & push만으로 배포**됩니다.

## 4. 배포 전 교체할 값 (한 곳)

`src/config/site.ts`에서 다음을 수정합니다.

| 항목 | 현재 값 | 교체할 값 |
| --- | --- | --- |
| `url` | `https://dailypulse.co.kr` | 실제 도메인 |
| `contactEmail` | `contact@dailypulse.co.kr` | 실제 수신 메일 |
| `adsensePublisherId` | `ca-pub-3760468716769489` | 애드센스 게시자 ID |
| `adsenseSlotArticle` | `0000000000` | 광고 단위 슬롯 ID |

그리고 `public/ads.txt`의 게시자 ID도 같은 값으로 바꿉니다.

```
google.com, pub-3760468716769489, DIRECT, f08c47fec0942fa0
```

- 광고 단위 슬롯 ID가 `0000000000`인 동안에는 본문 광고 지면을 그리지 않습니다 (빈 광고 박스·콘솔 오류 방지).
- 게시자 ID가 실제 값이면 `layout.tsx`에서 애드센스 스크립트가 자동 로드되고 `google-adsense-account` 확인 메타태그가 출력됩니다. 슬롯 ID까지 넣으면 기사 하단에 광고 지면이 표시됩니다.

## 5. Vercel 배포

1. GitHub에 저장소를 만들고 이 폴더를 push합니다.
2. Vercel → **Add New Project** → 저장소 선택.
3. Framework Preset: **Next.js** (자동 감지). Build Command `npm run build`, Output 기본값 그대로.
4. Deploy. 도메인을 연결한 뒤 `src/config/site.ts`의 `url`을 실제 도메인으로 바꿔 다시 배포합니다.
5. Google Search Console에 `https://도메인/sitemap.xml`을 제출합니다.

## 6. 검증 상태

- `npm run build`: 정적 페이지 전체 생성 (에러 0)
- 라우트: `/`, `/category/{tech,economy,trend,guide}`, `/posts/*`(16), `/about`, `/privacy`, `/terms`, `/contact`, `/tags`, `/search`, `/sitemap.xml`, `/robots.txt`, `/ads.txt`
- 외부 이미지·폰트 CDN을 쓰지 않아 콘솔 오류와 404가 없습니다. 커버 이미지는 카테고리 색과 타이포그래피로 그립니다.

## 7. 참고

- 기사 본문 스타일은 `src/app/globals.css`의 `.article-body`에서 관리합니다.
- 목차는 `src/lib/posts.ts`의 `extractToc`이 `##`/`###`를 읽어 자동 생성합니다.
- 읽기 시간은 공백 제외 글자 수를 분당 500자로 나눠 계산합니다.
