import type { Metadata } from "next";
import {
  absoluteUrl,
  breadcrumbSchema,
  localBusinessSchema,
  organizationSchema,
  siteConfig,
  webPageSchema,
} from "@/app/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the team for balcony safety nets, pigeon safety nets, invisible grills, sports nets, and bird spikes installation.",
  alternates: {
    canonical: absoluteUrl("/contact"),
  },
  openGraph: {
    title: `Contact ${siteConfig.appName}`,
    description: "Request a quote or inspection for safety installation work.",
    url: absoluteUrl("/contact"),
    siteName: siteConfig.appName,
    images: [
      {
        url: absoluteUrl(siteConfig.image),
        width: 1200,
        height: 630,
        alt: `${siteConfig.appName} contact`,
      },
    ],
    type: "website",
    locale: "en_IN",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = [
    organizationSchema(),
    localBusinessSchema(),
    webPageSchema({
      path: "/contact",
      name: `Contact ${siteConfig.appName}`,
      description:
        "Contact the team for safety net, invisible grill, sports net, and bird spike installation details.",
      type: "ContactPage",
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Contact", url: "/contact" },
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
