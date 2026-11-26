"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (next: AppLocale) => {
    if (next === locale) return;
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.replace(pathname, { locale: next });
    if (hash) {
      window.setTimeout(() => {
        window.location.hash = hash;
      }, 0);
    }
  };

  return (
    <div className={`lang-switch ${className}`} role="group" aria-label="Language">
      {routing.locales.map((item) => (
        <button
          key={item}
          type="button"
          className={`lang-btn ${locale === item ? "is-active" : ""}`}
          onClick={() => switchTo(item)}
          aria-pressed={locale === item}
        >
          {item === "zh" ? t("langZh") : t("langEn")}
        </button>
      ))}
    </div>
  );
}
