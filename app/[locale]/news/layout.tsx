import { setRequestLocale } from "next-intl/server";
import SiteFooter from "@/components/SiteFooter";
import NewsHeader from "@/components/news/NewsHeader";
import "./news.css";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default function NewsLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  setRequestLocale(params.locale);
  return (
    <div className="keraft news-shell">
      <NewsHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
