import type { Metadata } from "next";
import {
  absoluteUrl,
  breadcrumbSchema,
  itemListSchema,
  localBusinessSchema,
  organizationSchema,
  services,
  siteConfig,
  webPageSchema,
} from "@/app/data/site";

export const metadata: Metadata = {
  title: "Safety Guides",
  description:
    "Guides for balcony safety nets, pigeon safety nets, invisible grills, sports nets, and bird spikes installation.",
  alternates: {
    canonical: absoluteUrl("/blog"),
  },
  openGraph: {
    title: `Safety Guides | ${siteConfig.appName}`,
    description: "Practical installation guides for home safety solutions.",
    url: absoluteUrl("/blog"),
    siteName: siteConfig.appName,
    images: [
      {
        url: absoluteUrl(siteConfig.image),
        width: 1200,
        height: 630,
        alt: `${siteConfig.appName} guides`,
      },
    ],
    type: "website",
    locale: "en_IN",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = [
    organizationSchema(),
    localBusinessSchema(),
    webPageSchema({
      path: "/blog",
      name: `${siteConfig.appName} Safety Guides`,
      description:
        "Guides for choosing balcony safety nets, pigeon safety nets, invisible grills, sports nets, and bird spike installation.",
      type: "CollectionPage",
    }),
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${absoluteUrl("/blog")}#blog`,
      name: `${siteConfig.appName} Safety Guides`,
      url: absoluteUrl("/blog"),
      about: services.map((service) => service.title),
    },
    itemListSchema({
      name: "Safety guide topics",
      path: "/blog",
      items: services.map((service) => ({
        name: `${service.title}: What to Check Before Installation`,
        url: `/services/${service.slug}`,
        description: service.summary,
        image: service.image,
      })),
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Safety Guides", url: "/blog" },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {children}
    </>
  );
}
