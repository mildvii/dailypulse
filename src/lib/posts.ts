import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import { categoryBySlug, type CategorySlug } from "@/config/site";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO 날짜 (YYYY-MM-DD) */
  date: string;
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

function normalizeFrontmatter(data: Record<string, unknown>, slug: string): PostMeta {
  const category = String(data.category ?? "") as CategorySlug;
  if (!categoryBySlug[category]) {
    throw new Error(`[posts] ${slug}: 알 수 없는 카테고리 "${category}"`);
  }
  if (!data.title || !data.description || !data.date) {
    throw new Error(`[posts] ${slug}: title/description/date는 필수입니다.`);
  }
  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    date: String(data.date),
    updated: data.updated ? String(data.updated) : undefined,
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

  posts.sort((a, b) => (a.meta.date < b.meta.date ? 1 : a.meta.date > b.meta.date ? -1 : 0));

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
  const { slug, title, description, date, updated, category, tags, author, featured, readingMinutes, charCount, } = post;
  return { slug, title, description, date, updated, category, tags, author, featured, readingMinutes, charCount };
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
