"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function SiteFooter({ home = false }: { home?: boolean }) {
  const t = useTranslations("footer");
  const tBrand = useTranslations("brand");
  const homeHref = (section: string) => (home ? `#${section}` : `/#${section}`);

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <h4>{tBrand("name")}</h4>
            <p className="small">{tBrand("tagline")}<br />{t("taglineLine2")}</p>
          </div>
          <div>
            <h4>{t("product")}</h4>
            <div className="stack">
              <a href={homeHref("how")}>{t("how")}</a>
              <a href={homeHref("capabilities")}>{t("capabilities")}</a>
              <a href={homeHref("scenes")}>{t("scenes")}</a>
            </div>
          </div>
          <div>
            <h4>{t("services")}</h4>
            <div className="stack">
              <Link href="/business">{t("business")}</Link>
              <Link href="/news">{t("news")}</Link>
              <Link href="/about">{t("about")}</Link>
              <a href={homeHref("faq")}>{t("faq")}</a>
            </div>
          </div>
          <div>
            <h4>{t("legal")}</h4>
            <div className="stack">
              <a href="#">{t("terms")}</a>
              <a href="#">{t("privacy")}</a>
            </div>
          </div>
        </div>
        <div className="foot-meta">
          <div className="foot-meta-company">
            <span>© {new Date().getFullYear()} {tBrand("name")}</span>
            <span>{tBrand("company")}</span>
            <a href="mailto:company@huoideas.com">company@huoideas.com</a>
          </div>
          <div className="foot-meta-records">
            <a className="foot-meta-beian" href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">京ICP备2023009050号-4</a>
            <a className="foot-meta-beian" href="https://beian.mps.gov.cn/#/query/webSearch?code=11010502056767" target="_blank" rel="noopener noreferrer">京公网安备11010502056767号</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
