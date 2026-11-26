"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ARTICLES_PER_PAGE, articleListPath, formatArticleDate, type Article } from "@/lib/articles";

export default function ArticleList({ articles, total, page = 1 }: { articles: Article[]; total: number; page?: number }) {
  const t = useTranslations("news");
  const locale = useLocale();
  const totalPages = Math.max(1, Math.ceil(total / ARTICLES_PER_PAGE));
  const pageNumbers = [...new Set([1, page - 1, page, page + 1, totalPages])].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const numberLocale = locale === "en" ? "en-US" : "zh-CN";

  return (
    <>
      <section className="news-hero"><div className="wrap">
        <nav className="news-breadcrumb" aria-label={t("breadcrumb")}><Link href="/">{t("home")}</Link><span>/</span><span>{t("news")}</span></nav>
        <h1>{t("heroTitleBefore")}<span>{t("heroTitleAccent")}</span></h1>
        <p>{t("heroSub")}<br className="news-desktop-break" />{t("heroSub2")}</p>
        <div className="news-hero-meta"><span className="news-live-dot" />{t("heroMeta")}</div>
        {locale === "en" && <p className="news-locale-note muted">{t("chineseNotice")}</p>}
      </div></section>
      <section className="news-feed wrap" aria-labelledby="news-feed-title">
        <div className="news-feed-heading">
          <div><h2 id="news-feed-title">{page === 1 ? t("latest") : t("pageTitle", { page })}</h2></div>
          <p>{t("count", { total: total.toLocaleString(numberLocale) })}</p>
        </div>
        {articles.length ? (
          <div className="news-grid">{articles.map((article, i) => (
            <article key={article.slug} className={`news-card ${page === 1 && i === 0 ? "news-card--featured" : ""}`}>
              <h3><Link href={`/news/${article.slug}`} prefetch={false}>{article.title}</Link></h3>
              <p className="news-card-summary">{article.summary}</p>
              <div className="news-card-bottom">
                <span>
                  <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt, locale)}</time>
                  <span className="news-meta-dot">·</span>
                  {t("minutes", { n: article.readingMinutes })}
                </span>
                <Link href={`/news/${article.slug}`} prefetch={false} aria-label={t("readAria", { title: article.title })} className="news-read-arrow">↗</Link>
              </div>
            </article>
          ))}</div>
        ) : (
          <div className="news-empty">
            <h3>{t("emptyTitle")}</h3>
            <p>{t("emptyBody")}</p>
            <Link className="btn" href="/">{t("emptyCta")}</Link>
          </div>
        )}
        {totalPages > 1 && (
          <nav className="news-pagination" aria-label={t("pagination")}>
            {page > 1 && <Link href={articleListPath(page - 1)}>{t("prev")}</Link>}
            {pageNumbers.map((p, i) => (
              <span key={p}>
                {i > 0 && p - pageNumbers[i - 1] > 1 && <span className="news-page-gap">…</span>}
                <Link href={articleListPath(p)} aria-current={p === page ? "page" : undefined}>{p}</Link>
              </span>
            ))}
            {page < totalPages && <Link href={articleListPath(page + 1)}>{t("next")}</Link>}
          </nav>
        )}
      </section>
      <section className="news-bottom-cta wrap">
        <div><h2>{t("bottomTitle")}</h2><p>{t("bottomSub")}</p></div>
        <Link className="btn btn-primary" href="/#final-cta">{t("bottomCta")}</Link>
      </section>
    </>
  );
}
