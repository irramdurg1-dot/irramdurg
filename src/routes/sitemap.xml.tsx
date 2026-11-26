import { createFileRoute } from "@tanstack/react-router";
import { catalogueCategories } from "@/data/catalogue";
import { SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/sitemap/xml")({
  head: () => ({
    links: [],
    meta: [],
  }),
  loader: () => {
    const staticUrls = [
      { url: SITE_URL, changefreq: "daily", priority: 1.0 },
      { url: `${SITE_URL}/#about`, changefreq: "monthly", priority: 0.8 },
      { url: `${SITE_URL}/#contact`, changefreq: "monthly", priority: 0.8 },
    ];

    const categoryUrls = catalogueCategories.map((category) => ({
      url: `${SITE_URL}/category/${category.id}`,
      changefreq: "weekly",
      priority: 0.9,
    }));

    const allUrls = [...staticUrls, ...categoryUrls];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.url}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority.toFixed(1)}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

    return new Response(sitemap, {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  },
});