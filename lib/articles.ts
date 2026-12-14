import { cache } from "react";
import { articleHtml, plainText } from "./article-html";

export const ARTICLES_PER_PAGE = 9;
export const SITEMAP_PAGE_SIZE = 100;
export const ARTICLE_LOCALE = "en";
export const articleListPath = (page: number) => page === 1 ? "/news" : `/news/page/${page}`;
const DEFAULT_ARTICLE_API = "https://test-enginev2.huoideas.com/api/v1/public/seo/articles";
const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isValidSlug(value: string): boolean {
  return value.length > 0 && value.length <= 200 && value !== "page" && VALID_SLUG.test(value);
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  html: string;
  publishedAt: string;
  updatedAt: string;
  topic: string;
  author: string;
  readingMinutes: number;
}
export interface ArticlePage { articles: Article[]; total: number; }

function dateValue(value: unknown): string {
  if (!value) return "";
  const input = String(value);
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(input) ? `${input}T00:00:00+08:00`
    : /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/.test(input) ? `${input.replace(" ", "T")}+08:00` : input;
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString();
}

function normalizeArticle(value: unknown): Article {
  if (!value || typeof value !== "object") throw new Error("文章接口返回了无效文章");
  const data = value as Record<string, unknown>;
  const slug = typeof data.slug === "string" && data.slug.trim() ? data.slug.trim() : String(data.id ?? "").trim();
  const title = plainText(String(data.title ?? ""));
  if (!isValidSlug(slug) || !title || typeof data.content !== "string") throw new Error("文章接口缺少链接标识、标题或正文");
  const html = articleHtml(data.content);
  const text = plainText(html);
  const publishedAt = typeof data.publishAt === "number" && Number.isSafeInteger(data.publishAt) && data.publishAt > 0 && data.publishAt <= 253402271999999
    ? new Date(data.publishAt).toISOString() : dateValue(data.createTime);
  return {
    slug, title, html, publishedAt,
    updatedAt: dateValue(data.updateTime) || publishedAt,
    summary: plainText(String(data.summary || text)).slice(0, 180),
    topic: plainText(String(data.topic || "英语学习")),
    author: plainText(String(data.createBy || "咕噜口语")),
    readingMinutes: Math.max(1, Math.ceil(text.length / 400)),
  };
}

async function requestArticleApi(path: string, cacheSeconds: number, allowNotFound = false): Promise<unknown> {
  const api = (process.env.ARTICLE_API_BASE_URL || DEFAULT_ARTICLE_API).replace(/\/+$/, "");
  const response = await fetch(`${api}${path}`, {
    ...(cacheSeconds > 0 ? { next: { revalidate: cacheSeconds } } : { cache: "no-store" as const }),
    signal: AbortSignal.timeout(15000),
    headers: { Accept: "application/json" },
  });
  if (allowNotFound && response.status === 404) return null;
  if (!response.ok) throw new Error(`文章服务请求失败：HTTP ${response.status}`);
  const result = await response.json();
  if (!result || result.code !== "SUCCESS") throw new Error("文章服务返回失败状态");
  return result.data;
}

// React cache only deduplicates within a render; visitor requests always fetch fresh content.
export const getArticlePage = cache(async (page = 1, pageSize = ARTICLES_PER_PAGE, cacheSeconds = 0): Promise<ArticlePage> => {
  if (!Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(pageSize) || pageSize < 1) throw new Error("文章分页参数无效");
  const value = await requestArticleApi(`?pageNum=${page}&pageSize=${pageSize}&locale=${ARTICLE_LOCALE}`, cacheSeconds);
  if (!value || typeof value !== "object") throw new Error("文章列表接口格式异常");
  const data = value as Record<string, unknown>;
  const total = data.total;
  if (!Array.isArray(data.list) || typeof total !== "number" || !Number.isSafeInteger(total) || total < 0) throw new Error("文章列表接口格式异常");
  return { articles: data.list.map(normalizeArticle), total };
});

export const getArticle = cache(async (slug: string): Promise<Article | undefined> => {
  if (!isValidSlug(slug)) return undefined;
  const value = await requestArticleApi(`/${encodeURIComponent(slug)}?locale=${ARTICLE_LOCALE}`, 0, true);
  if (value == null) return undefined;
  const article = normalizeArticle(value);
  if (article.slug !== slug) throw new Error("文章详情接口返回的链接标识不匹配");
  return article;
});

export function formatArticleDate(iso: string, locale = "en") {
  const intlLocale = locale === "en" ? "en-US" : "zh-CN";
  if (!iso) return locale === "en" ? "Date unavailable" : "日期未提供";
  return new Intl.DateTimeFormat(intlLocale, { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Shanghai" }).format(new Date(iso));
}
