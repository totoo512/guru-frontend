"use client";

import { Button } from "antd";
import { AndroidFilled, AppleFilled } from "@ant-design/icons";
import { useLocale, useTranslations } from "next-intl";
import { assetsFor } from "@/lib/paths";

export default function AppDownloadContent() {
  const t = useTranslations("download");
  const A = assetsFor(useLocale());
  return (
    <div className="download-modal">
      <div className="modal-title">
        <h3>{t("title")}</h3>
        <p>{t("subtitle")}</p>
      </div>
      <div className="download-grid">
        <article className="download-platform">
          <div className="download-platform-head">
            <span><AppleFilled /></span>
            <div><b>iOS</b><small>{t("iosStore")}</small></div>
          </div>
          <img className="download-qr" src={`${A}ios.png`} alt={t("iosQrAlt")} />
          <Button
            className="download-store-link download-store-link--android"
            size="large"
            icon={<AppleFilled />}
            href="https://apps.apple.com/cn/app/%E5%92%95%E5%99%9C%E5%8F%A3%E8%AF%AD-ai%E5%A4%96%E6%95%991%E5%AF%B91%E7%BB%83%E5%8F%A3%E8%AF%AD/id6462875096"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("iosCta")}
          </Button>
        </article>
        <article className="download-platform">
          <div className="download-platform-head">
            <span><AndroidFilled /></span>
            <div><b>Android</b><small>{t("androidStore")}</small></div>
          </div>
          <img className="download-qr" src={`${A}android.png`} alt={t("androidQrAlt")} />
          <Button
            className="download-store-link download-store-link--android"
            size="large"
            icon={<AndroidFilled />}
            href="https://sj.qq.com/appdetail/com.huoideas.speakguru"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("androidCta")}
          </Button>
        </article>
      </div>
      <p className="download-tip">{t("tip")}</p>
    </div>
  );
}
