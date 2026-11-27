import { defineRouting } from "next-intl/routing";

/** Pure English site: single locale, no URL prefix. */
export const routing = defineRouting({
  locales: ["en"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
