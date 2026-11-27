import { ARTICLES_PER_PAGE, articleListPath, getArticlePage } from "@/lib/articles";
import { localePath } from "@/lib/i18n-seo";
import { siteUrl } from "@/lib/site";
import { xmlEscape, xmlResponse, sitemapUnavailable } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { total } = await getArticlePage(1, 1, 300);
    const pages = Math.ceil(total / ARTICLES_PER_PAGE);
    const staticPaths = ["/", "/business", "/about", "/news", ...Array.from({ length: Math.max(0, pages - 1) }, (_, i) => articleListPath(i + 2))];
    const urls = staticPaths.map((path) => siteUrl(localePath("en", path)));
    return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${xmlEscape(url)}</loc></url>`).join("")}</urlset>`);
  } catch (error) {
    console.error("Failed to load site sitemap", error);
    return sitemapUnavailable();
  }
}
