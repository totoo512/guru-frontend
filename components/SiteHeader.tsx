"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Popover } from "antd";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { assetsFor } from "@/lib/paths";
import type { useSiteTheme } from "@/lib/useSiteTheme";

type SiteHeaderProps = {
  theme: ReturnType<typeof useSiteTheme>;
  onPrimary: () => void;
  home?: boolean;
  variant?: "personal" | "business";
};

export default function SiteHeader({
  theme,
  onPrimary,
  home = false,
  variant = "personal",
}: SiteHeaderProps) {
  const t = useTranslations("nav");
  const tBrand = useTranslations("brand");
  const A = assetsFor(useLocale());
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { mode, changeMode, themePanel } = theme;
  const isBusiness = variant === "business";
  const homeHref = (section: string) => (home ? `#${section}` : `/#${section}`);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const prevRootOverflow = root.style.overflow;
    const prevRootScrollBehavior = root.style.scrollBehavior;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyWidth = body.style.width;
    const prevBodyPadding = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;
    return () => {
      root.style.overflow = prevRootOverflow;
      root.style.scrollBehavior = "auto";
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.width = prevBodyWidth;
      body.style.paddingRight = prevBodyPadding;
      window.scrollTo(0, scrollY);
      root.style.scrollBehavior = prevRootScrollBehavior;
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const secondaryHref = isBusiness ? "/" : "/business";
  const secondaryLabel = isBusiness ? t("backConsumer") : t("business");
  const barPrimaryLabel = isBusiness ? t("freeTrial") : t("downloadApp");
  const panelPrimaryLabel = isBusiness ? t("freeTrialOpen") : t("downloadFree");

  const runPrimary = () => {
    closeMenu();
    onPrimary();
  };

  return (
    <header className={`site-header ${isBusiness ? "site-header--business" : ""} ${menuOpen ? "is-menu-open" : ""}`}>
      <div className="wrap nav-inner">
        <a className="logo" href={isBusiness ? "#top" : homeHref("top")} onClick={closeMenu}>
          <img src={`${A}guru-icon.png`} alt={tBrand("name")} />
          <span>{tBrand("name")}</span>
          {isBusiness ? <small className="logo-badge">{t("businessBadge")}</small> : null}
        </a>

        <nav id="site-navigation" aria-label={t("mainNav")} className={`nav-panel ${menuOpen ? "is-open" : ""}`}>
          <ul className="nav-links" onClick={closeMenu}>
            {isBusiness ? (
              <>
                <li><a href="#top">{t("businessHome")}</a></li>
                <li><a href="#platform">{t("platform")}</a></li>
                <li><a href="#outcomes">{t("outcomes")}</a></li>
                <li><a href="#service">{t("service")}</a></li>
                <li><Link href="/news" aria-current={/^\/news(?:\/|$)/.test(pathname) ? "page" : undefined}>{t("news")}</Link></li>
                <li><Link href="/about" aria-current={pathname === "/about" ? "page" : undefined}>{t("about")}</Link></li>
                <li><a href="#faq">{t("faq")}</a></li>
              </>
            ) : (
              <>
                <li className="dropdown">
                  <a href={homeHref("top")} className="nav-link-dd">{t("product")} <i className="nav-chevron" /></a>
                  <div className="dropdown-menu">
                    <a href={homeHref("how")} className="dd-item">
                      <span className="dd-ico">✦</span>
                      <span className="dd-text"><b>{t("productCore")}</b><small>{t("productCoreDesc")}</small></span>
                    </a>
                  </div>
                </li>
                <li><a href={homeHref("how")}>{t("how")}</a></li>
                <li><a href={homeHref("capabilities")}>{t("capabilities")}</a></li>
                <li><a href={homeHref("scenes")}>{t("scenes")}</a></li>
                <li><Link href="/news" aria-current={/^\/news(?:\/|$)/.test(pathname) ? "page" : undefined}>{t("news")}</Link></li>
                <li><Link href="/about" aria-current={pathname === "/about" ? "page" : undefined}>{t("about")}</Link></li>
                <li><a href={homeHref("faq")}>{t("faq")}</a></li>
              </>
            )}
          </ul>

          <div className="nav-actions nav-actions--panel">
            <LanguageSwitcher />
            <Link className="btn" href={secondaryHref} onClick={closeMenu}>{secondaryLabel}</Link>
            <button type="button" className="btn btn-primary" onClick={runPrimary}>{panelPrimaryLabel}</button>
          </div>
        </nav>

        <div className="nav-actions nav-actions--bar">
          <LanguageSwitcher className="lang-switch--bar" />
          <div className="theme-switch">
            <Popover content={themePanel} trigger="click" placement="bottomRight" arrow={false} rootClassName="theme-popover">
              <button type="button" className="theme-btn" aria-label={t("switchTheme")}><span className="theme-dot" /></button>
            </Popover>
            <button
              type="button"
              className={`theme-btn mode-btn ${mode === "dark" ? "is-dark" : ""}`}
              aria-label={mode === "dark" ? t("switchLight") : t("switchDark")}
              onClick={(e) => changeMode(mode === "dark" ? "light" : "dark", e)}
            >
              <SunOutlined className="mode-sun" /><MoonOutlined className="mode-moon" />
            </button>
          </div>
          <Link className="btn nav-biz" href={secondaryHref}>{secondaryLabel}</Link>
          <button type="button" className="btn btn-primary" onClick={onPrimary}>{barPrimaryLabel}</button>
        </div>

        <button
          type="button"
          className={`nav-toggle ${menuOpen ? "is-open" : ""}`}
          aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav-burger" aria-hidden="true"><i /><i /><i /></span>
        </button>
      </div>

      <button
        type="button"
        className={`nav-dismiss ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
        tabIndex={-1}
        onClick={closeMenu}
      />
    </header>
  );
}
