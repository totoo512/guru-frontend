import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import NewsHeader from "@/components/news/NewsHeader";
import SiteFooter from "@/components/SiteFooter";
import { Link } from "@/i18n/navigation";
import { pageAlternates } from "@/lib/i18n-seo";
import { assetsFor } from "@/lib/paths";
import styles from "./about.module.css";

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "meta" });
  return {
    title: t("aboutTitle"),
    description: t("aboutDescription"),
    alternates: pageAlternates(params.locale, "/about"),
  };
}

export default async function AboutPage({ params }: Props) {
  setRequestLocale(params.locale);
  const t = await getTranslations("about");
  const tBrand = await getTranslations("brand");
  const ASSETS = assetsFor(params.locale);
  const values = t.raw("values") as Array<{ number: string; title: string; text: string }>;
  const tags = t.raw("tags") as string[];

  return (
    <div className="keraft">
      <NewsHeader />
      <main>
        <section className={styles.hero}>
          <div className={`wrap ${styles.heroGrid}`}>
            <div>
              <p className={styles.eyebrow}>{t("eyebrow")}</p>
              <h1>{t("heroTitle1")}<br />{t("heroTitle2")}<span>{t("heroTitleAccent")}</span></h1>
              <p className={styles.intro}>{t("intro")}</p>
              <Link className="btn btn-primary btn-lg" href="/#how">{t("cta")}</Link>
            </div>
            <div className={styles.brandCard}>
              <img src={`${ASSETS}guru-icon.png`} alt={t("brandAlt")} width={88} height={88} />
              <strong>{tBrand("name")} <span>{tBrand("nameEn")}</span></strong>
              <p>{t("brandTag")}</p>
              <div className={styles.tags}>{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className={`wrap ${styles.story}`}>
            <div><p className={styles.eyebrow}>{t("whoEyebrow")}</p><h2>{t("whoTitle1")}<br />{t("whoTitle2")}</h2></div>
            <div className={styles.prose}>
              <p>{t("p1")}</p>
              <p>{t("p2")}</p>
              <p>{t("p3")}</p>
            </div>
          </div>
        </section>

        <section className="section section--soft">
          <div className="wrap">
            <div className="section-head"><p className={styles.eyebrow}>{t("whatEyebrow")}</p><h2>{t("whatTitle")}</h2></div>
            <div className={styles.values}>{values.map((value) => <article className={styles.value} key={value.number}><span>{value.number}</span><h3>{value.title}</h3><p>{value.text}</p></article>)}</div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className={styles.contact}>
              <div><p className={styles.eyebrow}>{t("joinEyebrow")}</p><h2>{t("joinTitle")}</h2><p>{t("joinBody")}</p></div>
              <Link className="btn btn-primary" href="/business">{t("joinCta")}</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
