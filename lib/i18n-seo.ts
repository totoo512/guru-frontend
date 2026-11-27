import type { Metadata } from "next";
import { routing, type AppLocale } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

export function htmlLang(_locale?: string) {
  return "en";
}

export function ogLocale(_locale?: string) {
  return "en_US";
}

export function localePath(_locale: string, path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "" ? "/" : normalized;
}

export function pageAlternates(_locale: string, path: string): NonNullable<Metadata["alternates"]> {
  return {
    canonical: siteUrl(localePath("en", path)),
  };
}

export function isAppLocale(value: string): value is AppLocale {
  return (routing.locales as readonly string[]).includes(value);
}
