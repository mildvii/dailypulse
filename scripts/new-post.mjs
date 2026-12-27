#!/usr/bin/env node
/**
 * 새 기사 초안 파일을 만듭니다.
 *
 *   npm run new-post -- --slug my-article --title "기사 제목" --category tech
 *
 * 생성 위치: content/posts/{slug}.md
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
function arg(name, fallback = "") {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
}

const slug = arg("slug");
const title = arg("title", "제목을 입력하세요");
const category = arg("category", "tech");
const description = arg("description", "한두 문장 요약을 입력하세요.");

if (!slug) {
  console.error('사용법: npm run new-post -- --slug my-article --title "제목" --category tech');
  process.exit(1);
}

const now = new Date();
const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(now);
// 같은 날짜 글끼리 발행 순서대로 정렬할 수 있도록 발행 시각(KST)도 기록한다.
const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Seoul",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
}).format(now);
const publishedAt = `${today}T${time}+09:00`;

const file = path.join(process.cwd(), "content", "posts", `${slug}.md`);
if (fs.existsSync(file)) {
  console.error(`이미 존재합니다: ${file}`);
  process.exit(1);
}

const body = `---
title: "${title}"
description: "${description}"
date: "${today}"
publishedAt: "${publishedAt}"
category: "${category}"
tags: []
author: "데일리펄스 편집부"
featured: false
---

도입부를 씁니다. 독자가 겪는 상황을 한 문장으로 제시하고, 이 글에서 무엇을 얻을 수 있는지 밝힙니다.

## 첫 번째 소제목

본문을 씁니다. 가능하면 표나 체크리스트를 함께 넣습니다.

| 구분 | 내용 | 비고 |
| --- | --- | --- |
| 예시 | 예시 | 예시 |

## 두 번째 소제목

본문을 씁니다.

> 정리하면, 핵심을 한두 문장으로 남깁니다.
`;

fs.writeFileSync(file, body, "utf8");
console.log(`생성됨: content/posts/${slug}.md`);
