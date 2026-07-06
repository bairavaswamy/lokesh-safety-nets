import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import {
  absoluteUrl,
  breadcrumbSchema,
  itemListSchema,
  localBusinessSchema,
  organizationSchema,
  services,
  siteConfig,
  webPageSchema,
  whatsappLink,
} from "@/app/data/site";

export const metadata: Metadata = {
  title: "Work Gallery",
  description:
    "Installation visuals for balcony protection, invisible grills, pigeon control, sports net enclosures, and bird spike placements.",
  alternates: {
    canonical: absoluteUrl("/projects"),
  },
  openGraph: {
    title: `Work Gallery | ${siteConfig.appName}`,
    description:
      "Visual gallery for safety net, invisible grill, sports net, and bird spike installation work.",
    url: absoluteUrl("/projects"),
    siteName: siteConfig.appName,
    images: [
      {
        url: absoluteUrl(siteConfig.image),
        width: 1200,
        height: 630,
        alt: `${siteConfig.appName} work gallery`,
      },
    ],
    type: "website",
    locale: "en_IN",
  },
};

export default function ProjectsPage() {
  const schema = [
    organizationSchema(),
    localBusinessSchema(),
    webPageSchema({
      path: "/projects",
      name: `${siteConfig.appName} work gallery`,
      description:
        "Installation visuals for balcony protection, invisible grills, pigeon control, sports net enclosures, and bird spike placements.",
      type: "CollectionPage",
    }),
    itemListSchema({
      name: "Installation gallery services",
      path: "/projects",
      items: services.map((service) => ({
        name: service.title,
        url: `/services/${service.slug}`,
        description: service.summary,
        image: service.image,
      })),
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Work Gallery", url: "/projects" },
    ]),
  ];

  return (
    <div className="min-h-screen bg-[#f4f8fb] text-[#073b63]">
      <Navbar />

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0ba7b6]">
              Work gallery
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight text-[#073b63] md:text-6xl">
              Installation visuals for home safety work
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#526b78]">
              A clean visual set for balcony protection, invisible grills,
              pigeon control, sports net enclosures, and bird spike placements.
            </p>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group overflow-hidden rounded-lg border border-[#d7e8ee] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0ba7b6]">
                    {service.shortTitle}
                  </p>
                  <h2 className="mt-3 text-xl font-bold text-[#073b63]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[#526b78]">
                    {service.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[#073b63] px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-bold">Need a similar installation?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/70">
            Send your service type and location pincode for a quote.
          </p>
          <a
            href={whatsappLink(
              `Hi, I need a service quote from ${siteConfig.appName}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-lg bg-[#ff7a00] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d95f00]"
          >
            Request Quote
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
