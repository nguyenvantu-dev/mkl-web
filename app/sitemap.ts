import { MetadataRoute } from "next";
import { fetchPublishedArticles, toArticle, sortArticlesByNewest } from "@/lib/api";

const baseUrl = "https://mklexpress.com";

// Static routes shared by both locales (paths are the same — only /en prefix differs)
const staticRoutes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "daily", priority: 1.0 },
  { path: "/gioi-thieu", changeFrequency: "monthly", priority: 0.8 },
  { path: "/dich-vu/van-tai", changeFrequency: "weekly", priority: 0.9 },
  { path: "/tin-tuc", changeFrequency: "daily", priority: 0.8 },
  { path: "/tin-tuc/mkl", changeFrequency: "weekly", priority: 0.7 },
  { path: "/tin-tuc/nganh", changeFrequency: "weekly", priority: 0.7 },
  { path: "/lien-he", changeFrequency: "yearly", priority: 0.5 },
];

function buildAlternates(path: string) {
  return {
    languages: {
      vi: `${baseUrl}${path || "/"}`,
      en: `${baseUrl}/en${path}`,
      "x-default": `${baseUrl}${path || "/"}`,
    },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.flatMap((route) => [
    {
      url: `${baseUrl}${route.path || "/"}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: buildAlternates(route.path),
    },
    {
      url: `${baseUrl}/en${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority * 0.9,
      alternates: buildAlternates(route.path),
    },
  ]);

  // Dynamic article entries
  let articleEntries: MetadataRoute.Sitemap = [];
  try {
    const data = await fetchPublishedArticles();
    const articles = sortArticlesByNewest(data.map(toArticle));
    articleEntries = articles.flatMap((article) => {
      const path = `/tin-tuc/${article.slug}`;
      const lastMod = article.updatedAt ? new Date(article.updatedAt) : now;
      return [
        {
          url: `${baseUrl}${path}`,
          lastModified: lastMod,
          changeFrequency: "monthly" as const,
          priority: 0.6,
          alternates: buildAlternates(path),
        },
        {
          url: `${baseUrl}/en${path}`,
          lastModified: lastMod,
          changeFrequency: "monthly" as const,
          priority: 0.5,
          alternates: buildAlternates(path),
        },
      ];
    });
  } catch {
    // If CMS API is unreachable at build time, fall back to static-only sitemap
  }

  return [...staticEntries, ...articleEntries];
}
