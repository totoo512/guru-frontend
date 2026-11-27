export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** English marketing assets (UI shots under /assets/en/). */
export const ASSETS = `${BASE}/assets/en/`;

/** Kept for call-site compatibility; always returns English assets. */
export function assetsFor(_locale?: string | null) {
  return ASSETS;
}
