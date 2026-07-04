import publishedPages from "./published-pages.json";

export const publishedServiceSlugs = publishedPages.serviceSlugs;

const configuredAreaLinks = Object.entries(publishedPages.areaLinks);

export const publishedAreaLinks = configuredAreaLinks.flatMap(
  ([serviceSlug, locationSlugs]) =>
    locationSlugs.map((locationSlug) => ({
      serviceSlug,
      locationSlug,
    }))
);

export const publishedLocationSlugs = Array.from(
  new Set(publishedAreaLinks.map((item) => item.locationSlug))
);
