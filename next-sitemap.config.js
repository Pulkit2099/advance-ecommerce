module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  generateRobotsTxt: true,
  sitemapSize: 5000,
  additionalPaths: async (config) => {
    return ["/", "/products", "/cart", "/auth/login", "/auth/register"];
  },
  robotsTxtOptions: {
    additionalSitemaps: [],
  },
};
