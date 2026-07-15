import { bangaloreLocationInput } from "./bangalore-locations";
import {
  primaryBangaloreGmbPoint,
  type BangaloreGmbPoint,
} from "./gmb-points";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  image: string;
  highlights: string[];
};

export type ServiceLocation = {
  name: string;
  pincode: string;
  slug: string;
  city: "Bangalore" | "Mysore" | "Mangalore";
};

export const siteConfig = {
  appName: "Lokesh Enterprises",
  businessName: "Lokesh Safety Solutions",
  shortName: "LE",
  siteUrl: "https://lokeshsafetynets.com",
  phone: "+91 90086 58808",
  phoneHref: "tel:+919008658808",
  secondaryPhone: "+91 85220 76749",
  secondaryPhoneHref: "tel:+918522076749",
  whatsappNumber: "919008658808",
  email: "lokeshsafetynets@gmail.com",
  address: primaryBangaloreGmbPoint.address,
  city: "Bangalore",
  region: "Karnataka",
  country: "IN",
  geo: {
    latitude: primaryBangaloreGmbPoint.geo.latitude,
    longitude: primaryBangaloreGmbPoint.geo.longitude,
  },
  hours: "Mon-Sun 8:00 AM-9:00 PM",
  image: "/generated/bangalore-safety-nets-hero-home.webp",
  logo: "/generated/lokesh-safety-nets-logo.webp",
  logoIcon: "/favicon.png",
  googleTagManagerId: "GTM-W9959FMW",
  socialHandle: "lokeshsafetyents",
  socialLinks: [
    {
      name: "Instagram",
      url: "https://www.instagram.com/lokeshsafetyents/",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/lokeshsafetyents/",
    },
    {
      name: "Pinterest",
      url: "https://www.pinterest.com/lokeshsafetyents/",
    },
  ],
};

const organizationId = `${siteConfig.siteUrl}/#organization`;
const websiteId = `${siteConfig.siteUrl}/#website`;

export function businessSchemaId(point = primaryBangaloreGmbPoint) {
  return `${siteConfig.siteUrl}/#${point.id}`;
}

export const toSlug = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const titleFromSlug = (slug: string) =>
  slug
    .split("-")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");

export const services: Service[] = [
  {
    slug: "balcony-safety-nets",
    title: "Balcony Safety Nets",
    shortTitle: "Balcony Nets",
    image: "/generated/balcony-safety-nets-landing.webp",
    summary:
      "Measured balcony netting for apartments, rentals, villas, and family homes.",
    description:
      "Balcony safety nets add a steady safety layer without closing off light or ventilation. Each opening is measured on site, fixed with tidy anchor points, and finished so the balcony still works for everyday use.",
    highlights: [
      "Made-to-measure coverage for open balconies",
      "Outdoor-grade net and rope options",
      "Neat anchors with minimal visual impact",
      "Helpful for child, family, and pet safety",
    ],
  },
  {
    slug: "pigeon-safety-nets",
    title: "Pigeon Safety Nets",
    shortTitle: "Pigeon Nets",
    image: "/generated/pigeon-safety-nets-landing.webp",
    summary:
      "Pigeon-control netting for balconies, utility corners, ducts, and open shafts.",
    description:
      "Pigeon safety nets close common entry points while keeping airflow and daylight intact. The fitting is planned around railings, utility openings, and ledges so the space stays cleaner and easier to maintain.",
    highlights: [
      "Humane bird-entry prevention",
      "Cleaner balconies and utility areas",
      "Transparent and durable net choices",
      "Custom fitting for awkward openings",
    ],
  },
  {
    slug: "invisible-grills",
    title: "Invisible Grills",
    shortTitle: "Invisible Grills",
    image: "/generated/invisible-grills-landing.webp",
    summary:
      "Slim stainless steel grill systems for balconies and windows where views matter.",
    description:
      "Invisible grills add a modern safety barrier using tensioned stainless steel wires. They are suited for homes that need stronger protection than netting while keeping the balcony or window visually open.",
    highlights: [
      "Open-view safety for apartments and homes",
      "Tensioned stainless steel wire system",
      "Suitable for balconies and windows",
      "Designed for a clean architectural finish",
    ],
  },
  {
    slug: "sports-nets",
    title: "Sports Nets",
    shortTitle: "Sports Nets",
    image: "/generated/sports-nets-landing.webp",
    summary:
      "Sports net layouts for cricket practice, rooftops, schools, and play zones.",
    description:
      "Sports nets help create safer, more controlled practice spaces by reducing ball escape and protecting nearby areas. Layouts can be planned for terraces, rooftops, schools, and apartment-community play zones.",
    highlights: [
      "Cricket and multi-sport practice setups",
      "Terrace, rooftop, and court protection",
      "Outdoor netting with strong support options",
      "Custom height, width, and enclosure planning",
    ],
  },
  {
    slug: "bird-spikes-installation",
    title: "Bird Spikes Installation",
    shortTitle: "Bird Spikes",
    image: "/generated/bird-spikes-installation-landing.webp",
    summary:
      "Low-profile bird spike fitting for ledges, parapets, AC areas, signs, and balcony edges.",
    description:
      "Bird spikes discourage birds from resting on narrow edges without blocking the structure. They are a practical choice for ledges, parapets, signage, AC outdoor-unit areas, and places where netting is not the right fit.",
    highlights: [
      "Stainless steel spike options",
      "Made for ledges and narrow edges",
      "Clean, low-profile fitting",
      "Can be combined with pigeon safety nets",
    ],
  },
];

const mysuruLocationInput = [
  ["Ashokpuram", "570008"],
  ["Basaveswara Block", "571602"],
  ["Belvadi", "571186"],
  ["Bogadi", "570026"],
  ["Brindavan Extension", "570020"],
  ["Chamundi Extn", "570004"],
  ["Chamundi Hill", "570010"],
  ["Chamundipuram", "570004"],
  ["Devaraja Mohalla", "570001"],
  ["Food Technology", "570013"],
  ["Gandhinagar", "570007"],
  ["Gayathripuram", "570001"],
  ["Gokulam Extension", "570002"],
  ["Hinkal", "570017"],
  ["Indira Nagar", "570010"],
  ["Industrial Estate", "570020"],
  ["Industrial Suburb", "570008"],
  ["Iningere", "570001"],
  ["Ittigegud", "570010"],
  ["Jalapuri", "570019"],
  ["Jayalakshmipuram Extension", "570012"],
  ["Jayanagar Extension", "570014"],
  ["J.P.Nagar", "570008"],
  ["J.T. Extension", "570023"],
  ["Jyothinagar", "570011"],
  ["Kabir Road", "570001"],
  ["Kantharaje Urs Road", "570004"],
  ["K.R.Circle", "570001"],
  ["K.R.Mohalla", "570024"],
  ["Krishnamurthy Puram", "570004"],
  ["Kuvempunagar", "570023"],
  ["Kyathamaranahalli", "570019"],
  ["Lakshmipuram", "570004"],
  ["Lashkar Mohalla", "570001"],
  ["Manasagangothri", "570006"],
  ["Mandi Mohalla", "570021"],
  ["Metagalli", "570016"],
  ["Mysore Fort", "570004"],
  ["Mysore Head Office", "570001"],
  ["Mysore Law Courts", "570004"],
  ["Mysore South", "570008"],
  ["Mysore University", "570005"],
  ["Nachanahalli Palya", "570008"],
  ["Narasimharaja Mohalla", "570007"],
  ["Nanjumallige Circle", "570004"],
  ["Nazarbad", "570010"],
  ["New Bamboo Bazar", "570021"],
  ["New Banimantap Extension", "570015"],
  ["P.T.C.Campus", "570011"],
  ["Rajendranagar", "570007"],
  ["Ramakrishna Vidyalaya", "570020"],
  ["Ramanuja Road", "570004"],
  ["Regional College of Education", "570006"],
  ["Saraswathi Puram", "570009"],
  ["Sarvajanika Hostel Road", "570004"],
  ["Second Idiga", "570021"],
  ["Shivarathreeswara Nagar", "570015"],
  ["Siddarthanagar", "570011"],
  ["Sri Krishnarajendra Mills", "570003"],
  ["Srirampura", "570008"],
  ["Tilak Nagar", "570021"],
  ["Udayagiri", "570019"],
  ["University Campus", "570005"],
  ["V.V.Market", "570004"],
  ["Vani Vilils Mohalla", "570002"],
  ["Vidyaranyapuram", "570008"],
  ["Vijayanagar", "570017"],
  ["Vishweshwara Nagar", "570008"],
  ["Yadavagiri", "570020"],
  ["Yelwal", "571130"],
] as const;

const mangaloreLocationInput = [
  ["Kadri", "575002"],
  ["Bejai", "575004"],
  ["Kankanady", "575002"],
  ["Hampankatta", "575001"],
  ["Surathkal", "575014"],
] as const;

export const mysuruLocations: ServiceLocation[] = mysuruLocationInput.map(
  ([name, pincode]) => ({
    name,
    pincode,
    slug: toSlug(name),
    city: "Mysore",
  })
);

export const mangaloreLocations: ServiceLocation[] = mangaloreLocationInput.map(
  ([name, pincode]) => ({
    name,
    pincode,
    slug: toSlug(name),
    city: "Mangalore",
  })
);

export const bangaloreLocations: ServiceLocation[] =
  bangaloreLocationInput.map((location) => ({
    ...location,
    city: "Bangalore",
  }));

export const locations: ServiceLocation[] = [
  ...bangaloreLocations,
  ...mysuruLocations,
  ...mangaloreLocations,
];

export const serviceSlugs = services.map((service) => service.slug);
export const locationNames = locations.map((location) => location.name);

export const locationSlugAliases: Record<string, string> = {
  kadiri: "kadri",
};

export function resolveLocationSlug(slug: string) {
  return locationSlugAliases[slug] ?? slug;
}

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getLocation(slug: string) {
  const resolvedSlug = resolveLocationSlug(slug);

  return locations.find((location) => location.slug === resolvedSlug);
}

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function absoluteUrl(path = "") {
  if (!path) return siteConfig.siteUrl;
  if (path.startsWith("http")) return path;

  const rawPath = path.startsWith("/") ? path : `/${path}`;
  const suffixIndex = rawPath.search(/[?#]/);
  const pathname =
    suffixIndex >= 0 ? rawPath.slice(0, suffixIndex) : rawPath;
  const suffix = suffixIndex >= 0 ? rawPath.slice(suffixIndex) : "";
  const hasFileExtension = /\/[^/]+\.[^/]+$/.test(pathname);
  const normalizedPath =
    pathname !== "/" && !pathname.endsWith("/") && !hasFileExtension
      ? `${pathname}/`
      : pathname;

  return `${siteConfig.siteUrl}${normalizedPath}${suffix}`;
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.appName,
    alternateName: siteConfig.businessName,
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    logo: absoluteUrl(siteConfig.logo),
    image: absoluteUrl(siteConfig.image),
    telephone: siteConfig.phone,
    sameAs: siteConfig.socialLinks.map((link) => link.url),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["en", "kn"],
      },
      {
        "@type": "ContactPoint",
        telephone: siteConfig.secondaryPhone,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["en", "kn"],
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.appName,
    alternateName: siteConfig.businessName,
    url: siteConfig.siteUrl,
    inLanguage: "en-IN",
    publisher: {
      "@id": organizationId,
    },
  };
}

export function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
  image = siteConfig.image,
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  image?: string;
}) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": websiteId,
    },
    about: {
      "@id": organizationId,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(image),
    },
  };
}

export function localBusinessSchema(point = primaryBangaloreGmbPoint) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessSchemaId(point),
    name: point.businessName,
    alternateName: siteConfig.appName,
    url: siteConfig.siteUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: absoluteUrl(siteConfig.image),
    logo: absoluteUrl(siteConfig.logo),
    sameAs: siteConfig.socialLinks.map((link) => link.url),
    priceRange: "Contact for quote",
    hasMap: point.mapUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: point.address,
      addressLocality: point.city,
      addressRegion: point.region,
      postalCode: point.pincode,
      addressCountry: siteConfig.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: point.geo.latitude,
      longitude: point.geo.longitude,
    },
    openingHours: siteConfig.hours,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "21:00",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "customer service",
      },
      {
        "@type": "ContactPoint",
        telephone: siteConfig.secondaryPhone,
        contactType: "customer service",
      },
    ],
    parentOrganization: {
      "@id": organizationId,
    },
    areaServed: [
      "Bengaluru",
      "Mysuru",
      "Mangaluru",
    ].map((city) => ({
      "@type": "Place",
      name: city,
      address: {
        "@type": "PostalAddress",
        addressLocality: city,
        addressRegion: siteConfig.region,
        addressCountry: siteConfig.country,
      },
    })),
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
      },
    })),
  };
}

export function serviceSchema(
  service: Service,
  location?: ServiceLocation,
  providerPoint?: BangaloreGmbPoint
) {
  const area = location
    ? `${location.name}, ${location.city} ${location.pincode}`
    : `${siteConfig.city} service areas`;
  const url = location
    ? `/services/${service.slug}/${location.slug}`
    : `/services/${service.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(url)}#service`,
    name: location ? `${service.title} in ${location.name}` : service.title,
    serviceType: service.title,
    provider: {
      "@type": "LocalBusiness",
      "@id": businessSchemaId(providerPoint ?? primaryBangaloreGmbPoint),
    },
    areaServed: {
      "@type": "Place",
      name: area,
    },
    description: location
      ? `${service.description} Available in ${location.name}, ${location.pincode}.`
      : service.description,
  };
}

export function itemListSchema({
  name,
  path,
  items,
}: {
  name: string;
  path: string;
  items: Array<{
    name: string;
    url: string;
    description?: string;
    image?: string;
  }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: absoluteUrl(path),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Thing",
        name: item.name,
        url: absoluteUrl(item.url),
        description: item.description,
        image: item.image ? absoluteUrl(item.image) : undefined,
      },
    })),
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function faqSchema(faqs: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}
