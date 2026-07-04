/* eslint-disable @typescript-eslint/no-require-imports */
/** @type {import('next-sitemap').IConfig} */
const publishedPages = require("./app/data/published-pages.json");

const standaloneServiceSlugs = [
  "duct-area-nets",
  "window-safety-nets",
  "terrace-safety-nets",
  "transparent-nets",
  "ball-stop-nets",
  "pet-safety-nets",
  "monkey-safety-nets",
];
const serviceSlugs = new Set([
  ...publishedPages.serviceSlugs,
  ...standaloneServiceSlugs,
]);
const publishedAreaPaths = new Set(
  Object.entries(publishedPages.areaLinks).flatMap(
    ([serviceSlug, locationSlugs]) =>
      locationSlugs.map(
        (locationSlug) => `/services/${serviceSlug}/${locationSlug}`
      )
  )
);

const config = {
  siteUrl: "https://bangaloresafetynets.com",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
  exclude: ["/admin/*", "/api/*", "/private/*", "/404"],
  transform: async (_config, path) => {
    const parts = path.split("/").filter(Boolean);

    if (parts[0] === "services") {
      const serviceSlug = parts[1];
      const locationSlug = parts[2];

      if (!serviceSlug || !serviceSlugs.has(serviceSlug)) {
        return null;
      }

      if (locationSlug && !publishedAreaPaths.has(path)) {
        return null;
      }
    }

    return {
      loc: path,
      changefreq: path.includes("/services") ? "weekly" : "monthly",
      priority: path === "/" ? 1.0 : path.includes("/services") ? 0.9 : 0.7,
      lastmod: new Date().toISOString(),
    };
  },
  trailingSlash: true,
  outDir: "./out",
};

module.exports = config;
