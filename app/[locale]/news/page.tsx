import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ArticleList from "@/components/news/ArticleList";
import { getArticlePage } from "@/lib/articles";
import { localePath, ogLocale, pageAlternates } from "@/lib/i18n-seo";
import { siteUrl } from "@/lib/site";

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "meta" });
  return {
    title: t("newsTitle"),
    description: t("newsDescription"),
    alternates: pageAlternates(params.locale, "/news"),
    openGraph: {
      title: t("newsOgTitle"),
      description: t("newsOgDescription"),
      url: siteUrl(localePath(params.locale, "/news")),
      type: "website",
      locale: ogLocale(params.locale),
    },
  };
}

export default async function NewsPage({ params }: Props) {
  setRequestLocale(params.locale);
  const { articles, total } = await getArticlePage();
  return <ArticleList articles={articles} total={total} />;
}
