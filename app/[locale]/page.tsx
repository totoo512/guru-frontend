"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Collapse, ConfigProvider, Space, theme as antdTheme } from "antd";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import AppDownloadContent from "@/components/AppDownloadContent";
import AnimatedModal from "@/components/AnimatedModal";
import { Link } from "@/i18n/navigation";
import { useSiteTheme } from "@/lib/useSiteTheme";
import { assetsFor } from "@/lib/paths";

type SceneIntent = { label: string; title: string; fear: string; ai: string; goals: string[]; sentences: string[]; vocab: string[] };
type SceneCategory = { name: string; intents: SceneIntent[] };
type Award = { issuer: string; title: string; desc: string };
type Step = { title: string; short: string; heading: string; body: string; points: string[] };
type Capability = { title: string; body: string; p1: string; p2: string };
type Stat = { num: string; label: string };
type SceneCard = { name: string; detail: string };
type Pain = { tag: string; title: string; body: string };

const awardMedia = [
  { media: "award-certs.jpg", photo: true, full: "award-certs.jpg" },
  { media: "award-suzhou-trophy.jpg", photo: true, full: "award-suzhou-trophy.jpg" },
  { media: "award-haidian-trophy.jpg", photo: true, full: "award-haidian-trophy.jpg" },
  { media: "award-certificate.jpg", photo: true, full: "award-certificate.jpg" },
  { media: "award-wuhu-certificate.jpg", photo: true, full: "award-wuhu-certificate.jpg" },
];
const stepImages = ["how-scene.png", "how-foundation.png", "how-practice.png", "how-track.png"];
const capImages = ["cap-assess.png", "cap-free-talk.png", "cap-pron.png", "cap-grammar.png", "cap-vocab.png", "cap-streak.png", "cap-rank.png"];
const sceneImages = ["scene-daily.png", "scene-career.png", "scene-exam.png", "scene-travel.png"];
const painImages = ["pain-meeting.png", "pain-generic.png", "pain-measure.png"];
const sceneKeys = ["daily", "career", "exam", "travel"] as const;
const sceneAvatars = ["Lora", "Ace", "Anna", "Lucas", "Emily", "Olivia", "Daniel", "Ella", "Henry", "Ethan", "Grace"].map((n) => `https://cdn.oral-craft.com/ai_virtual_human/${n}/avatar.png`);

export default function Home() {
  const t = useTranslations("home");
  const tBrand = useTranslations("brand");
  const A = assetsFor(useLocale());
  const [step, setStep] = useState(0);
  const [cap, setCap] = useState(0);
  const [faq, setFaq] = useState(0);
  const [modal, setModal] = useState<"download" | "award" | "scene" | null>(null);
  const [award, setAward] = useState(0);
  const [scene, setScene] = useState(0);
  const [intent, setIntent] = useState(0);
  const [now, setNow] = useState(() => new Date());
  const [avatar, setAvatar] = useState(0);

  const awards = t.raw("awards") as Award[];
  const heroStats = t.raw("stats") as Stat[];
  const steps = t.raw("steps") as Step[];
  const capabilities = t.raw("capabilities") as Capability[];
  const scenes = t.raw("scenes") as SceneCard[];
  const pains = t.raw("pains") as Pain[];
  const reviews = t.raw("reviews") as string[][];
  const faqs = t.raw("faqs") as string[][];
  const bizPoints = t.raw("bizPoints") as string[];
  const sceneCategories = t.raw("sceneCategories") as Record<string, SceneCategory>;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (modal !== "scene") return;
    setAvatar(Math.floor(Math.random() * sceneAvatars.length));
  }, [modal, scene, intent]);

  const clock = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
  const sceneCat = sceneCategories[sceneKeys[scene]];
  const sceneIt = sceneCat.intents[intent];
  const siteTheme = useSiteTheme();
  const { mode, current } = siteTheme;

  return (
    <ConfigProvider theme={{ algorithm: mode === "dark" ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm, token: { colorPrimary: current.brand, borderRadius: 12, fontFamily: '"MiSans Normal","PingFang SC",-apple-system,system-ui,sans-serif' } }}>
      <main className="keraft">
        <SiteHeader home theme={siteTheme} onPrimary={() => setModal("download")} />

        <section className="hero" id="top"><div className="wrap grid grid-2 hero-grid">
          <div className="hero-copy">
            <p className="hero-brand">{tBrand("name")}</p>
            <h1 className="hero-title">{t("heroTitleBefore")}<span className="hero-title-accent">{t("heroTitleAccent")}</span>{t("heroTitleAfter")}</h1>
            <p className="hero-sub">{t("heroSub")}</p>
            <Space className="hero-actions" size={10} wrap>
              <button className="btn btn-primary btn-lg hero-download-cta" onClick={() => setModal("download")}>{t("heroCta")}</button>
            </Space>
            <div className="hero-stats">{heroStats.map((item) => <div className="hero-stat" key={item.label}><strong>{item.num}</strong><span>{item.label}</span></div>)}</div>
          </div>
          <div className="hero-visual"><div className="hero-cover-wrap">
            <img className="hero-cover" src={`${A}cover.png`} alt={t("coverAlt")} />
            <span className="guru-bubble guru-bubble--a">{t("bubbleA")}</span>
            <span className="guru-bubble guru-bubble--b">{t("bubbleB")}</span>
            <span className="guru-bubble guru-bubble--c">{t("bubbleC")}</span>
          </div></div>
        </div></section>

        <section className="section" id="honors"><span className="honors-blob honors-blob--brand" /><span className="honors-blob honors-blob--warm" /><div className="wrap">
          <div className="honors-lead"><div className="honors-heading"><h2 style={{ marginBottom: 0 }}>{t("honorsTitle")}</h2></div><p className="muted">{t("honorsSub")}</p></div>
          <div className="awards-row">{awards.map((x, i) => <button className="award-card" key={x.title} onClick={() => { setAward(i); setModal("award"); }}><span className={`award-media ${awardMedia[i].photo ? "award-media--photo" : ""}`}><img src={`${A}${awardMedia[i].media}`} alt={x.title} /></span><span className="award-meta"><span className="award-issuer"><i className="award-issuer-dot" />{x.issuer}</span><strong>{x.title}</strong><span className="award-title">{x.desc}</span><span className="award-cta">{t("viewCertificate")}</span></span></button>)}</div>
        </div></section>

        <section className="section" id="pain"><div className="wrap"><div className="section-head"><h2>{t("painTitle")}</h2><p className="muted">{t("painSub")}</p></div><div className="pain-grid">
          {pains.map((item, i) => <article className="pain-card" key={item.tag}><div className="pain-media"><img src={`${A}${painImages[i]}`} alt={item.title} /></div><div className="pain-body"><h4>{item.title}</h4><p>{item.body}</p></div></article>)}
        </div></div></section>

        <section className="section section--soft" id="how"><div className="wrap"><div className="section-head"><h2>{t("howTitle")}</h2><p className="muted">{t("howSub")}</p></div><div className="how-flow"><div className="how-step-nav">{steps.map((s, i) => <button key={s.title} className={`step ${step === i ? "is-active" : ""}`} onClick={() => setStep(i)}><span className="step-num">{i + 1}</span><h4>{s.title}</h4><p>{s.short}</p></button>)}</div><div className="box how-panel grid grid-2 panel-fade" key={step}><div><h3>{steps[step].heading}</h3><p>{steps[step].body}</p><ul>{steps[step].points.map((p) => <li key={p}>{p}</li>)}</ul></div><div className="shot shot--wide"><img src={`${A}${stepImages[step]}`} alt={steps[step].title} /></div></div></div></div></section>

        <section className="section" id="capabilities"><div className="wrap"><div className="section-head"><h2>{t("capsTitle")}</h2><p className="muted">{t("capsSub")}</p></div><div className="tabs">{capabilities.map((c, i) => <button key={c.title} className={`tab ${cap === i ? "is-active" : ""}`} onClick={() => setCap(i)}>{c.title}</button>)}</div><div className="box grid grid-2 capability-panel panel-fade" key={cap}><div><h3>{capabilities[cap].title}</h3><p>{capabilities[cap].body}</p><ul><li>{capabilities[cap].p1}</li><li>{capabilities[cap].p2}</li></ul></div><div className="shot shot--wide"><img src={`${A}${capImages[cap]}`} alt={capabilities[cap].title} /></div></div></div></section>

        <section className="section section--soft" id="scenes"><div className="wrap"><div className="section-head"><h2>{t("scenesTitle")}</h2><p className="muted">{t("scenesSub")}</p></div><div className="scene-gallery">{scenes.map((s, i) => <button className="scene-card" key={s.name} onClick={() => { setScene(i); setIntent(0); setModal("scene"); }}><img src={`${A}${sceneImages[i]}`} alt={t("sceneAlt", { name: s.name })} /><span className="scene-card-hover"><b className="scene-card-cta">{t("scenePreview")}</b></span><span className="scene-card-cap"><strong>{s.name}</strong><em>{s.detail}</em></span></button>)}</div></div></section>

        <section className="section" id="biz-teaser"><div className="wrap"><div className="box grid grid-2 biz-box"><div><h2>{t("bizTitle")}</h2><p>{t("bizBody")}</p><ul>{bizPoints.map((p) => <li key={p}>{p}</li>)}</ul><Link className="btn btn-primary" href="/business">{t("bizCta")}</Link></div><Link className="shot shot--wide" href="/business"><img src={`${A}business-hero.png`} alt={t("bizImgAlt")} /></Link></div></div></section>

        <section className="section section--soft reviews"><div className="wrap"><div className="section-head"><h2>{t("reviewsTitle")}</h2><p className="muted">{t("reviewsSub")}</p></div></div><div className="review-walls">{[reviews, reviews.slice().reverse()].map((row, j) => <div className={`review-wall review-wall--${j ? "b" : "a"}`} key={j}><div className="review-wall-track">{[...row, ...row].map((r, i) => <article className="review-card" key={`${j}-${i}`}><strong>{r[0]}</strong><span className="review-stars">★★★★★</span><span className="review-meta">{r[1]}</span><p>{r[2]}</p></article>)}</div></div>)}</div></section>

        <section className="section" id="faq"><div className="wrap grid grid-2 faq-layout"><div><h2>{t("faqTitle")}</h2><Collapse className="faq-collapse" accordion activeKey={faq < 0 ? [] : [String(faq)]} onChange={(key) => setFaq(key.length ? Number(key[0]) : -1)} expandIconPosition="end" expandIcon={({ isActive }) => <span className={`acc-icon ${isActive ? "is-active" : ""}`} aria-hidden="true" />} items={faqs.map((f, i) => ({ key: String(i), label: f[0], children: <p>{f[1]}</p> }))} /></div><aside className="box faq-side"><p className="hero-brand faq-side-brand">{tBrand("name")}</p><h3>{t("faqSideTitle")}</h3><p className="muted">{t("faqSideSub")}</p><button className="btn btn-primary" onClick={() => setModal("download")}>{t("faqSideDownload")}</button><div className="divider" /><p className="small">{t("faqSideBizHint")}</p><Link className="btn btn-sm" href="/business">{t("faqSideBiz")}</Link></aside></div></section>

        <section className="section center" id="final-cta"><div className="wrap"><h2>{t("finalTitle")}</h2><p className="muted">{t("finalSub")}</p><div className="cta-row"><button className="btn btn-primary btn-lg" onClick={() => setModal("download")}>{t("finalDownload")}</button><Link className="btn btn-lg" href="/business">{t("finalBusiness")}</Link></div></div></section>

        <SiteFooter home />

        <AnimatedModal open={modal !== null} onClose={() => setModal(null)} className={modal === "download" ? "modal--download" : modal === "award" ? "modal--award" : modal === "scene" ? "modal--scene" : ""}>
          {modal === "download" && <AppDownloadContent />}
          {modal === "award" && <><div className="modal-title"><h3>{awards[award].title}</h3><p>{awards[award].issuer} · {awards[award].desc}</p></div><div className="award-full"><img src={`${A}${awardMedia[award].full}`} alt={awards[award].title} /></div></>}
          {modal === "scene" && <div className="scene-modal"><div className="scene-modal-nav"><h3>{sceneCat.name}</h3><span className="scene-modal-label">{t("scenePickLabel")}</span><div className="scene-modal-intents">{sceneCat.intents.map((x, i) => <button key={x.label} className={i === intent ? "is-active" : ""} onClick={() => setIntent(i)}>{x.label}</button>)}</div><button className="btn btn-primary scene-modal-cta" onClick={() => setModal("download")}>{t("sceneDownloadCta")}</button></div><div className="scene-modal-preview"><div className="phone-device--scene"><div className="phone-screen"><div className="phone-app"><div className="iphone-status"><span className="iphone-time">{clock}</span><span className="iphone-island" /><span className="iphone-icons"><svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true"><rect x="0" y="7" width="3" height="4" rx="0.8" /><rect x="4.5" y="5" width="3" height="6" rx="0.8" /><rect x="9" y="2.5" width="3" height="8.5" rx="0.8" /><rect x="13.5" y="0" width="3" height="11" rx="0.8" /></svg><svg width="16" height="11" viewBox="0 0 16 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M1.5 4a10 10 0 0 1 13 0" /><path d="M4 6.8a 6.5 6.5 0 0 1 8 0" /><path d="M6.6 9.4a3 3 0 0 1 2.8 0" /></svg><svg width="25" height="12" viewBox="0 0 25 12" fill="none" aria-hidden="true"><rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="15" height="8" rx="2" fill="currentColor" /><path d="M23 4v4a2.2 2.2 0 0 0 0-4Z" fill="currentColor" opacity=".4" /></svg></span></div><div className="phone-app-body panel-fade" key={scene * 10 + intent}><div className="phone-lesson-head"><strong>{sceneIt.title}</strong><span>{sceneIt.fear}</span></div><div className="phone-bubble"><span className="phone-bubble-label">{t("sceneAiLabel")}</span><div className="phone-bubble-row"><img className="phone-avatar" src={sceneAvatars[avatar]} alt={t("sceneAiAlt")} /><p>{sceneIt.ai}</p></div></div><div className="phone-card"><span className="phone-card-title">{t("sceneGoalsTitle")}</span><ol className="phone-goals">{sceneIt.goals.map((g, i) => <li key={g}><span className="goal-num">{i + 1}</span>{g}</li>)}</ol></div><div className="phone-card"><span className="phone-card-title">{t("sceneSentencesTitle")}</span><div className="phone-sents">{sceneIt.sentences.map((s) => <span key={s}>{s}</span>)}</div></div><div className="phone-card"><span className="phone-card-title">{t("sceneVocabTitle")}</span><div className="phone-vocab">{sceneIt.vocab.map((v) => <span key={v}>{v}</span>)}</div></div></div><div className="phone-home" /></div></div></div></div></div>}
        </AnimatedModal>
      </main>
    </ConfigProvider>
  );
}
