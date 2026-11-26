import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { htmlLang, pageAlternates } from "@/lib/i18n-seo";
import { ASSETS } from "@/lib/paths";
import { SITE_URL } from "@/lib/site";

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: t("homeTitle"),
    description: t("homeDescription"),
    icons: { icon: `${ASSETS}guru-icon.png` },
    alternates: pageAlternates(params.locale, "/"),
  };
}

const themeScript = `try{var d=document.documentElement,t=localStorage.getItem("guru-theme"),m=localStorage.getItem("guru-mode");d.dataset.theme=["guru","mint","violet","sunset","aurora","jade","nebula","ember"].indexOf(t)>-1?t:"aurora";d.dataset.mode=m==="dark"?"dark":"light"}catch(e){}`;

export default async function LocaleLayout({ children, params }: Props) {
  if (!hasLocale(routing.locales, params.locale)) notFound();
  setRequestLocale(params.locale);
  const messages = await getMessages();

  return (
    <html lang={htmlLang(params.locale)} data-theme="aurora" data-mode="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
