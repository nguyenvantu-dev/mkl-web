/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://mklexpress.com",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: "/admin" },
      { userAgent: "*", disallow: "/private/" },
    ],
  },
  // Disable auto-discovery; pages defined manually in additionalPaths
  transform: async () => null,
  additionalPaths: async (config) => {
    const siteUrl = config.siteUrl;

    const pages = [
      { path: "/", priority: 1.0, changefreq: "yearly" },
      { path: "/gioi-thieu", priority: 0.8, changefreq: "monthly" },
      { path: "/dich-vu/van-tai", priority: 0.8, changefreq: "weekly" },
      { path: "/tin-tuc", priority: 0.8, changefreq: "weekly" },
      { path: "/tin-tuc/mkl", priority: 0.7, changefreq: "weekly" },
      { path: "/tin-tuc/nganh", priority: 0.7, changefreq: "weekly" },
      { path: "/lien-he", priority: 0.5, changefreq: "yearly" },
    ];

    const result = [];
    const lastmod = new Date().toISOString();

    for (const { path, priority, changefreq } of pages) {
      const viPath = path === "/" ? "" : path;
      const enPath = path === "/" ? "/en" : `/en${path}`;

      const alternateRefs = [
        { href: `${siteUrl}${viPath}`, hreflang: "vi", hrefIsAbsolute: true },
        { href: `${siteUrl}${enPath}`, hreflang: "en", hrefIsAbsolute: true },
      ];

      // Vietnamese version (no locale prefix)
      result.push({ loc: path, changefreq, priority, lastmod, alternateRefs });
      // English version (/en/ prefix)
      result.push({ loc: enPath, changefreq, priority, lastmod, alternateRefs });
    }

    return result;
  },
};
