"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

export default function NewsError({ reset }: { reset: () => void }) {
  const t = useTranslations("news");
  const router = useRouter();
  return (
    <section className="wrap section news-empty" role="alert">
      <h1>{t("errorTitle")}</h1>
      <p>{t("errorBody")}</p>
      <button className="btn" onClick={() => { router.refresh(); reset(); }}>{t("errorRetry")}</button>
    </section>
  );
}
