import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import { categoryBySlug, type CategorySlug } from "@/config/site";
import { publishedOrder } from "./published-order";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO 날짜 (YYYY-MM-DD) */
  date: string;
  /**
   * 발행 시각 (ISO 8601). 같은 날짜 글끼리의 정렬 기준.
   * frontmatter publishedAt(또는 시각 포함 date) → 기존 글은 최초 커밋 시각
   * (published-order.ts) → 없으면 해당 날짜 00:00 KST 순으로 정한다.
   */
  publishedAt: string;
  updated?: string;
  category: CategorySlug;
  tags: string[];
  author: string;
  featured: boolean;
  /** 본문에서 계산 */
  readingMinutes: number;
  charCount: number;
};

export type Post = PostMeta & {
  content: string;
  html: string;
  toc: TocItem[];
  prev: PostMeta | null;
  next: PostMeta | null;
};

export type TocItem = { id: string; text: string; depth: 2 | 3 };

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

/** 마크다운 본문에서 공백 제외 글자 수를 센다 (한국어 기준 분량 표시용) */
function countChars(text: string): number {
  return text.replace(/\s/g, "").length;
}

function readingMinutes(chars: number): number {
  // 한국어 기준 분당 약 500자, 최소 1분
  return Math.max(1, Math.round(chars / 500));
}

/**
 * frontmatter 날짜 값을 정규화한다.
 * 따옴표 없는 `date: 2026-12-27`은 YAML 파서가 Date 객체로 읽어
 * String() 변환 시 "Sun Dec 27 2026 ..."이 되므로(정렬·표시가 깨짐)
 * Date 객체와 시각 포함 문자열을 모두 YYYY-MM-DD + 타임스탬프로 바꾼다.
 */
function parseDateValue(value: unknown, slug: string, field: string): { date: string; timestamp: number } {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw new Error(`[posts] ${slug}: ${field} 날짜를 해석할 수 없습니다.`);
    }
    // YAML 날짜만 있는 값은 UTC 자정으로 파싱되므로 ISO 앞부분이 곧 날짜다.
    return { date: value.toISOString().slice(0, 10), timestamp: value.getTime() };
  }
  const raw = String(value).trim();
  const match = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}(?::\d{2})?)(Z|[+-]\d{2}:?\d{2})?)?$/.exec(raw);
  if (!match) {
    throw new Error(`[posts] ${slug}: ${field}는 YYYY-MM-DD 또는 ISO 8601 시각이어야 합니다. ("${raw}")`);
  }
  const [, date, time, offset] = match;
  // 시각이 있으면 오프셋 없는 값은 KST로 본다. 날짜만 있으면 그날 00:00 KST.
  const timestamp = Date.parse(time ? `${date}T${time}${offset ?? "+09:00"}` : `${date}T00:00:00+09:00`);
  if (Number.isNaN(timestamp)) {
    throw new Error(`[posts] ${slug}: ${field} 날짜를 해석할 수 없습니다. ("${raw}")`);
  }
  return { date, timestamp };
}

function hasTime(value: unknown): boolean {
  // Date 객체는 따옴표 없는 날짜가 파싱된 것이라 실제 발행 시각이 아니다.
  return typeof value === "string" && /[T ]\d{2}:\d{2}/.test(value);
}

function normalizeFrontmatter(data: Record<string, unknown>, slug: string): PostMeta {
  const category = String(data.category ?? "") as CategorySlug;
  if (!categoryBySlug[category]) {
    throw new Error(`[posts] ${slug}: 알 수 없는 카테고리 "${category}"`);
  }
  if (!data.title || !data.description || !data.date) {
    throw new Error(`[posts] ${slug}: title/description/date는 필수입니다.`);
  }
  const parsedDate = parseDateValue(data.date, slug, "date");
  // 발행 시각 우선순위: publishedAt > 시각 포함 date > 최초 커밋 시각 > 날짜 자정.
  // 커밋 시각은 같은 날짜 안에서의 순서에만 쓰므로, 날짜를 소급한 글도
  // 다른 날짜 글보다 앞으로 튀지 않는다(정렬 1순위는 date).
  const publishedTimestamp = data.publishedAt
    ? parseDateValue(data.publishedAt, slug, "publishedAt").timestamp
    : hasTime(data.date)
      ? parsedDate.timestamp
      : publishedOrder[slug]
        ? Date.parse(publishedOrder[slug])
        : parsedDate.timestamp;
  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    date: parsedDate.date,
    publishedAt: new Date(publishedTimestamp).toISOString(),
    updated: data.updated ? parseDateValue(data.updated, slug, "updated").date : undefined,
    category,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    author: String(data.author ?? "데일리펄스 편집부"),
    featured: Boolean(data.featured),
    readingMinutes: 1,
    charCount: 0,
  };
}

/* ------------------------------------------------------------------ */
/* 마크다운 렌더링                                                     */
/* ------------------------------------------------------------------ */

function createMarked(): Marked {
  let headingIndex = 0;

  const marked = new Marked({
    gfm: true,
    breaks: false,
  });

  marked.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
        const text = this.parser.parseInline(token.tokens);
        const id = `s-${headingIndex++}`;
        return `<h${token.depth} id="${id}">${text}</h${token.depth}>\n`;
      },
      table(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Table) {
        const header = token.header
          .map(
            (cell) =>
              `<th align="${cell.align ?? "left"}">${this.parser.parseInline(cell.tokens)}</th>`,
          )
          .join("");
        const body = token.rows
          .map(
            (row) =>
              `<tr>${row
                .map(
                  (cell) =>
                    `<td align="${cell.align ?? "left"}">${this.parser.parseInline(cell.tokens)}</td>`,
                )
                .join("")}</tr>`,
          )
          .join("");
        return `<div class="table-wrap"><table><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table></div>\n`;
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
        const text = this.parser.parseInline(token.tokens);
        const external = /^https?:\/\//.test(token.href);
        const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${token.href}"${attrs}>${text}</a>`;
      },
    },
  });

  return marked;
}

/** 본문에서 h2/h3 목차를 뽑아낸다. id는 렌더러와 같은 순서(s-0, s-1…)로 매긴다. */
function extractToc(markdown: string): TocItem[] {
  const items: TocItem[] = [];
  const lines = markdown.split("\n");
  let inCode = false;
  let index = 0;

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const match = /^(#{1,4})\s+(.*)$/.exec(line);
    if (!match) continue;
    const depth = match[1].length;
    if (depth !== 2 && depth !== 3) {
      // h1·h4도 렌더러에서 id를 소비하므로 인덱스를 맞춰 준다
      index += 1;
      continue;
    }
    const text = match[2]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();
    items.push({ id: `s-${index}`, text, depth: depth as 2 | 3 });
    index += 1;
  }
  return items;
}

/* ------------------------------------------------------------------ */
/* 파일 읽기                                                           */
/* ------------------------------------------------------------------ */

let cache: Map<string, Post> | null = null;

function readAll(): Map<string, Post> {
  if (cache) return cache;

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const meta = normalizeFrontmatter(data, slug);
    const chars = countChars(content);
    meta.charCount = chars;
    meta.readingMinutes = readingMinutes(chars);
    return { meta, content };
  });

  // 날짜 내림차순, 같은 날짜면 실제 발행 시각 내림차순(슬러그 알파벳순 아님).
  // 동률이면 슬러그순으로 결정적으로 고정한다.
  posts.sort(
    (a, b) =>
      b.meta.date.localeCompare(a.meta.date) ||
      b.meta.publishedAt.localeCompare(a.meta.publishedAt) ||
      a.meta.slug.localeCompare(b.meta.slug),
  );

  const map = new Map<string, Post>();
  posts.forEach((entry, i) => {
    const older = posts[i + 1]?.meta ?? null;
    const newer = posts[i - 1]?.meta ?? null;
    map.set(entry.meta.slug, {
      ...entry.meta,
      content: entry.content,
      html: "",
      toc: [],
      prev: older,
      next: newer,
    });
  });

  cache = map;
  return map;
}

export function getAllPosts(): PostMeta[] {
  return Array.from(readAll().values()).map(stripBody);
}

export function getAllSlugs(): string[] {
  return Array.from(readAll().keys());
}

export function getPost(slug: string): Post | null {
          const post = readAll().get(slug);
  if (!post) return null;
  const marked = createMarked();
  const toc = extractToc(post.content);
  const html = marked.parse(post.content) as string;
  return { ...post, html, toc };
}

export function getPostsByCategory(category: CategorySlug): PostMeta[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function getFeatured(): PostMeta | null {
  const posts = getAllPosts();
  // 히어로는 항상 최신 글(posts는 날짜 내림차순 정렬)
  return posts[0] ?? null;
}

export function getLatest(limit?: number): PostMeta[] {
  const posts = getAllPosts();
  return typeof limit === "number" ? posts.slice(0, limit) : posts;
}

export function getRelated(post: PostMeta, limit = 3): PostMeta[] {
  const sameCategory = getAllPosts().filter((p) => p.slug !== post.slug && p.category === post.category);
  const others = getAllPosts().filter((p) => p.slug !== post.slug && p.category !== post.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "ko"));
}

function stripBody(post: Post): PostMeta {
  const { slug, title, description, date, publishedAt, updated, category, tags, author, featured, readingMinutes, charCount } = post;
  return { slug, title, description, date, publishedAt, updated, category, tags, author, featured, readingMinutes, charCount };
}

/* ------------------------------------------------------------------ */
/* 날짜 포맷                                                           */
/* ------------------------------------------------------------------ */

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y}년 ${m}월 ${d}일`;
}

export function formatDateShort(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}월 ${d}일`;
}
