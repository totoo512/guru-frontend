import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ArticleList from "@/components/news/ArticleList";
import { ARTICLES_PER_PAGE, articleListPath, getArticlePage } from "@/lib/articles";
import { pageAlternates } from "@/lib/i18n-seo";

type Props = { params: { locale: string; page: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "meta" });
  const path = articleListPath(Number(params.page));
  return {
    title: t("newsPageTitle", { page: params.page }),
    alternates: pageAlternates(params.locale, path),
  };
}

export default async function NewsPaged({ params }: Props) {
  setRequestLocale(params.locale);
  const page = Number(params.page);
  if (!/^[1-9]\d*$/.test(params.page) || !Number.isSafeInteger(page) || page < 2) notFound();
  const { articles, total } = await getArticlePage(page);
  if (page > Math.ceil(total / ARTICLES_PER_PAGE)) notFound();
  return <ArticleList articles={articles} total={total} page={page} />;
}
