import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageAlternates } from "@/lib/i18n-seo";

type Props = { children: React.ReactNode; params: { locale: string } };

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "meta" });
  return {
    title: t("businessTitle"),
    description: t("businessDescription"),
    alternates: pageAlternates(params.locale, "/business"),
  };
}

export default function BusinessLayout({ children, params }: Props) {
  setRequestLocale(params.locale);
  return children;
}
