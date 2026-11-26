import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { formatArticleDate, getArticle, getArticlePage } from "@/lib/articles";
import { jsonLd } from "@/lib/article-html";
import { localePath, ogLocale, pageAlternates } from "@/lib/i18n-seo";
import { siteUrl } from "@/lib/site";

type Props = { params: { locale: string; id: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle(params.id);
  if (!article) notFound();
  const t = await getTranslations({ locale: params.locale, namespace: "meta" });
  const path = `/news/${article.slug}`;
  return {
    title: `${article.title} | ${t("articleTitleSuffix")}`,
    description: article.summary,
    alternates: pageAlternates(params.locale, path),
    openGraph: {
      title: article.title,
      description: article.summary,
      url: siteUrl(localePath(params.locale, path)),
      type: "article",
      locale: ogLocale(params.locale),
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
    },
    twitter: { card: "summary", title: article.title, description: article.summary },
  };
}

export default async function ArticlePage({ params }: Props) {
  setRequestLocale(params.locale);
  const locale = await getLocale();
  const t = await getTranslations("news");
  const tBrand = await getTranslations("brand");
  const article = await getArticle(params.id);
  if (!article) notFound();
  const others = (await getArticlePage().catch(() => ({ articles: [], total: 0 }))).articles.filter((item) => item.slug !== article.slug);
  const related = [...others.filter((item) => item.topic === article.topic).slice(0, 3), ...others.filter((item) => item.topic !== article.topic).slice(0, 3)].slice(0, 3);
  const path = `/news/${article.slug}`;
  const url = siteUrl(localePath(params.locale, path));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.summary, datePublished: article.publishedAt || undefined, dateModified: article.updatedAt || undefined, author: { "@type": "Organization", name: article.author }, publisher: { "@type": "Organization", name: tBrand("name"), url: siteUrl(localePath(params.locale, "/")) }, mainEntityOfPage: url, url }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("home"), item: siteUrl(localePath(params.locale, "/")) }, { "@type": "ListItem", position: 2, name: t("news"), item: siteUrl(localePath(params.locale, "/news")) }, { "@type": "ListItem", position: 3, name: article.title, item: url }] }) }} />
      <div className="wrap news-detail-wrap">
        <nav className="news-breadcrumb" aria-label={t("breadcrumb")}>
          <Link href="/">{t("home")}</Link><span>/</span><Link href="/news">{t("news")}</Link><span>/</span><span>{t("article")}</span>
        </nav>
        {locale === "en" && <p className="news-locale-note muted">{t("chineseNotice")}</p>}
        <div className="news-detail-grid">
          <article className="news-article">
            <header className="news-article-header">
              <Link className="news-back" href="/news">{t("back")}</Link>
              <h1>{article.title}</h1>
              <p className="news-article-summary">{article.summary}</p>
              <div className="news-article-meta">
                <span>{article.author}</span><span>·</span>
                <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt, locale)}</time>
                <span>·</span>
                <span>{t("minutes", { n: article.readingMinutes })}</span>
              </div>
              {article.updatedAt !== article.publishedAt && (
                <p className="news-updated">{t("updated")} <time dateTime={article.updatedAt}>{formatArticleDate(article.updatedAt, locale)}</time></p>
              )}
            </header>
            <div className="news-prose" dangerouslySetInnerHTML={{ __html: article.html }} />
            <div className="news-article-end">
              <span>{t("endNote")}</span>
              <Link href="/news">{t("exploreMore")}</Link>
            </div>
          </article>
          <aside className="news-sidebar">
            <div className="news-side-promo">
              <h2>{t("sideTitle1")}<br />{t("sideTitle2")}</h2>
              <p>{t("sideBody")}</p>
              <Link className="btn btn-primary" href="/#final-cta">{t("sideCta")}</Link>
            </div>
            {related.length > 0 && (
              <div className="news-related">
                <h2>{t("related")}</h2>
                {related.map((item) => (
                  <Link key={item.slug} href={`/news/${item.slug}`} prefetch={false}>
                    <h3>{item.title}</h3>
                    <time dateTime={item.publishedAt}>{formatArticleDate(item.publishedAt, locale)}</time>
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
