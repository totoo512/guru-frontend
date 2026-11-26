import type { Metadata } from "next";
import { routing, type AppLocale } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

export function htmlLang(locale: string) {
  return locale === "en" ? "en" : "zh-CN";
}

export function ogLocale(locale: string) {
  return locale === "en" ? "en_US" : "zh_CN";
}

export function localePath(locale: string, path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === routing.defaultLocale) return normalized === "" ? "/" : normalized;
  if (normalized === "/") return `/${locale}`;
  return `/${locale}${normalized}`;
}

export function languageAlternates(path: string): NonNullable<Metadata["alternates"]>["languages"] {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale === "zh" ? "zh-CN" : "en"] = siteUrl(localePath(locale, path));
  }
  languages["x-default"] = siteUrl(localePath(routing.defaultLocale, path));
  return languages;
}

export function pageAlternates(locale: string, path: string): NonNullable<Metadata["alternates"]> {
  return {
    canonical: siteUrl(localePath(locale, path)),
    languages: languageAlternates(path),
  };
}

export function isAppLocale(value: string): value is AppLocale {
  return (routing.locales as readonly string[]).includes(value);
}
