export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const ASSETS = `${BASE}/assets/`;

/** Locale-aware marketing assets. English UI shots live under /assets/en/. */
export function assetsFor(locale?: string | null) {
  return locale === "en" ? `${BASE}/assets/en/` : ASSETS;
}
