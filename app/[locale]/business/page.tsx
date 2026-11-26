"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  CheckCircleFilled,
  DashboardOutlined,
  FieldTimeOutlined,
  LineChartOutlined,
  RiseOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Collapse, ConfigProvider, theme as antdTheme } from "antd";
import AnimatedModal from "@/components/AnimatedModal";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { assetsFor } from "@/lib/paths";
import { useSiteTheme } from "@/lib/useSiteTheme";
import styles from "./business.module.css";

type ContactType = "trial" | "consult" | null;

const customers: Array<{ name: string; logo: string }> = [
  { name: "宁德时代", logo: "https://cdn.oral-craft.com/web/_next/static/media/宁德时代.a547f16f.png" },
  { name: "三星", logo: "https://cdn.oral-craft.com/web/_next/static/media/三星.46d9df6f.jpeg" },
  { name: "惠普", logo: "https://cdn.oral-craft.com/web/_next/static/media/惠普.20a14e3a.jpeg" },
  { name: "海信集团", logo: "https://cdn.oral-craft.com/web/_next/static/media/海信集团.e65657c9.png" },
  { name: "中航工业", logo: "https://cdn.oral-craft.com/web/_next/static/media/中航工业.d80e0e13.png" },
  { name: "雪花啤酒", logo: "https://cdn.oral-craft.com/web/_next/static/media/雪花啤酒.54936a2c.gif" },
  { name: "喜临门", logo: "https://cdn.oral-craft.com/web/_next/static/media/喜临门.5d5fd739.jpeg" },
  { name: "苏美达", logo: "https://cdn.oral-craft.com/web/_next/static/media/苏美达.fa57ddf7.jpeg" },
  { name: "中铁装备", logo: "https://cdn.oral-craft.com/web/_next/static/media/中铁装备.068a16b9.png" },
  { name: "思源电气", logo: "https://cdn.oral-craft.com/web/_next/static/media/思源电气.5e7d0e1a.png" },
  { name: "天正电气", logo: "https://cdn.oral-craft.com/web/_next/static/media/天正电气.068d0a80.png" },
  { name: "网宿科技", logo: "https://cdn.oral-craft.com/web/_next/static/media/网宿科技.e6879ae3.png" },
  { name: "群创光电", logo: "https://cdn.oral-craft.com/web/_next/static/media/群创光电.d572cf78.jpeg" },
  { name: "景旺电子", logo: "https://cdn.oral-craft.com/web/_next/static/media/景旺电子.e1fbf082.jpg" },
  { name: "德国科世达", logo: "https://cdn.oral-craft.com/web/_next/static/media/德国科世达.b6d73487.jpeg" },
  { name: "明珞装备", logo: "https://cdn.oral-craft.com/web/_next/static/media/明珞装备.22586868.jpeg" },
  { name: "锦江航运", logo: "https://cdn.oral-craft.com/web/_next/static/media/锦江航运.d53b7719.png" },
  { name: "中圣集团", logo: "https://cdn.oral-craft.com/web/_next/static/media/中圣集团.347eda55.jpg" },
  { name: "三峰环境", logo: "https://cdn.oral-craft.com/web/_next/static/media/三峰环境.0566503b.jpg" },
  { name: "三峰卡万塔", logo: "https://cdn.oral-craft.com/web/_next/static/media/三峰卡万塔.d823f3aa.jpg" },
  { name: "鉴衡认证", logo: "partners/cgc.png" },
  { name: "亨利式", logo: "partners/henry.jpg" },
  { name: "山东农业大学", logo: "partners/sdau.png" },
  { name: "河北农业大学", logo: "partners/hebau.jpeg" },
  { name: "海南师范大学", logo: "partners/hainnu.jpeg" },
  { name: "澳门科技大学", logo: "partners/must-emblem.png" },
];

function customerLogo(logo: string, assets: string) {
  return logo.startsWith("http") ? logo : `${assets}${logo}`;
}

const outcomeIcons = [FieldTimeOutlined, CheckCircleFilled, LineChartOutlined];
const outcomeImages = ["business-outcome-1.png", "business-outcome-2.png", "business-outcome-3.png"];

export default function BusinessPage() {
  const t = useTranslations("business");
  const tBrand = useTranslations("brand");
  const A = assetsFor(useLocale());
  const siteTheme = useSiteTheme();
  const { mode, current } = siteTheme;
  const [contact, setContact] = useState<ContactType>(null);
  const [outcome, setOutcome] = useState(0);

  const adminFeatures = t.raw("adminFeatures") as string[];
  const learnerFeatures = t.raw("learnerFeatures") as string[];
  const outcomes = t.raw("outcomes") as Array<{ title: string; description: string; stat: string }>;
  const faqs = t.raw("faqs") as string[][];
  const serviceSteps = t.raw("serviceSteps") as string[][];

  return (
    <ConfigProvider theme={{ algorithm: mode === "dark" ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm, token: { colorPrimary: current.brand, borderRadius: 12, fontFamily: '"MiSans Normal","PingFang SC",-apple-system,system-ui,sans-serif' } }}>
      <main className={styles.page}>
        <SiteHeader variant="business" theme={siteTheme} onPrimary={() => setContact("trial")} />

        <section className={styles.hero} id="top">
          <div className={styles.heroGlowA} />
          <div className={styles.heroGlowB} />
          <div className={styles.wrap}>
            <div className={styles.heroCopy}>
              <h1><span>{tBrand("name")}</span>{t("heroTitleSuffix")}</h1>
              <h2>{t("heroH2a")}<br />{t("heroH2b")}</h2>
              <p>{t("heroBody")}</p>
              <div className={styles.heroActions}>
                <button className={styles.primaryButton} onClick={() => setContact("trial")}>{t("trialCta")}</button>
                <button className={styles.secondaryButton} onClick={() => setContact("consult")}>{t("consultCta")}</button>
              </div>
              <div className={styles.heroProof}>
                <div><strong>1000+</strong><span>{t("proofUsers")}</span></div>
                <div><strong>{t("proofSeatsNum")}</strong><span>{t("proofSeats")}</span></div>
                <div><strong>{t("proofServiceLabel")}</strong><span>{t("proofService")}</span></div>
              </div>
            </div>
            <div className={styles.heroVisual}>
              <div className={styles.dashboardFrame}>
                <img src={`${A}business-hero.png`} alt={t("dashAlt")} />
              </div>
              <div className={`${styles.floatingMetric} ${styles.metricA}`}><DashboardOutlined /><span><b>92%</b>{t("metricComplete")}</span></div>
              <div className={`${styles.floatingMetric} ${styles.metricB}`}><RiseOutlined /><span><b>+28%</b>{t("metricSpeak")}</span></div>
            </div>
          </div>
        </section>

        <section className={styles.trust} aria-label={t("trustAria")}>
          <div className={styles.wrap}>
            <div className={styles.trustLead}>
              <h2>{t("trustTitle")}</h2>
              <p>{t("trustSub")}</p>
            </div>
            <div className={styles.logoWall}>
              {[customers.slice(0, 13), customers.slice(13)].map((row, rowIndex) => (
                <div className={styles.logoWallRow} key={rowIndex}>
                  <div className={`${styles.logoWallTrack} ${rowIndex === 1 ? styles.logoWallTrackReverse : ""}`}>
                    {[...row, ...row].map((customer, index) => (
                      <figure className={styles.logoChip} key={`${rowIndex}-${customer.name}-${index}`} aria-hidden={index >= row.length}>
                        <span className={styles.logoChipMedia}>
                          <img src={customerLogo(customer.logo, A)} alt={customer.name} />
                        </span>
                        <figcaption>{customer.name}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.platform} id="platform">
          <div className={styles.wrap}>
            <div className={styles.platformHead}>
              <h2>{t("platformTitle")}</h2>
              <p>{t("platformSub")}</p>
            </div>
            <div className={styles.platformGrid}>
              <article className={styles.platformCard}>
                <div className={styles.platformCardHead}><h3>{t("adminTitle")}</h3><span>Web</span></div>
                <ul>{adminFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <div className={styles.platformShot}><img src={`${A}business-admin.png`} alt={t("adminAlt")} /></div>
              </article>
              <article className={styles.platformCard}>
                <div className={styles.platformCardHead}><h3>{t("learnerTitle")}</h3><span>APP</span></div>
                <ul>{learnerFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <div className={styles.platformShot}><img src={`${A}business-learner.png`} alt={t("learnerAlt")} /></div>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.outcomes} id="outcomes">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2>{t("outcomesTitle")}</h2>
              <p>{t("outcomesSub")}</p>
            </div>
            <div className={styles.outcomeLayout}>
              <div className={styles.outcomeTabs}>{outcomes.map((item, index) => {
                const Icon = outcomeIcons[index];
                return <button className={outcome === index ? styles.outcomeActive : ""} key={item.title} onClick={() => setOutcome(index)}><Icon /><span><b>{item.title}</b><em>{item.description}</em></span></button>;
              })}</div>
              <div className={styles.outcomeVisual} key={outcome}><img src={`${A}${outcomeImages[outcome]}`} alt={outcomes[outcome].title} /></div>
            </div>
          </div>
        </section>

        <section className={styles.service} id="service">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2>{t("serviceTitle")}</h2>
              <p>{t("serviceSub")}</p>
            </div>
            <div className={styles.serviceGrid}>
              {serviceSteps.map(([num, title, body]) => <article key={num}><span>{num}</span><h3>{title}</h3><p>{body}</p></article>)}
            </div>
          </div>
        </section>

        <section className={styles.faq} id="faq">
          <div className={styles.wrap}>
            <div className={styles.faqLayout}>
              <div className={styles.faqLead}><h2>{t("faqTitle")}</h2><p>{t("faqSub")}</p><button className={styles.secondaryButton} onClick={() => setContact("consult")}>{t("faqContact")}</button></div>
              <Collapse className={styles.faqCollapse} accordion expandIconPosition="end" expandIcon={({ isActive }) => <span className={`${styles.faqIcon} ${isActive ? styles.faqIconActive : ""}`} aria-hidden="true" />} items={faqs.map(([label, answer], index) => ({ key: String(index), label, children: <p>{answer}</p> }))} />
            </div>
          </div>
        </section>

        <section className={`section center ${styles.finalCta}`} id="final-cta">
          <div className="wrap">
            <h2>{t("finalTitle")}</h2>
            <p className="muted">{t("finalSub")}</p>
            <div className="cta-row">
              <button className="btn btn-primary btn-lg" onClick={() => setContact("trial")}>{t("finalTrial")}</button>
              <button className="btn btn-lg" onClick={() => setContact("consult")}>{t("finalDemo")}</button>
            </div>
          </div>
        </section>

        <SiteFooter />

        <AnimatedModal open={contact !== null} onClose={() => setContact(null)} className={styles.contactModal}>
          {contact && <div className={styles.modalBody}>
            <span className={styles.modalIcon}>{contact === "trial" ? <SafetyCertificateOutlined /> : <TeamOutlined />}</span>
            <h2>{contact === "trial" ? t("modalTrialTitle") : t("modalConsultTitle")}</h2>
            <p>{contact === "trial" ? t("modalTrialBody") : t("modalConsultBody")}</p>
            <img src={`${A}${contact === "trial" ? "business-trial.png" : "business-consult.png"}`} alt={t("modalQrAlt")} />
            <small>{t("modalHint")}</small>
          </div>}
        </AnimatedModal>
      </main>
    </ConfigProvider>
  );
}
