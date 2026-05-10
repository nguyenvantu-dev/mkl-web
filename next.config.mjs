import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n.ts");

const nextConfig = {
  experimental: {
    // Limit workers to reduce memory
    workerThreads: false,
    cpus: 2,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "pub-99c08cb1333848799ea7396fa0c922e1.r2.dev",
      },
    ],
  },
  async redirects() {
    return [
      // 301 redirect from old vercel preview domain to canonical domain.
      // Preserves path so SEO link equity flows to mklexpress.com.
      {
        source: "/:path*",
        has: [{ type: "host", value: "ghtm-web.vercel.app" }],
        destination: "https://mklexpress.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);