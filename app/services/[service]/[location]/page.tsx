import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import { getGmbPointForLocation } from "@/app/data/gmb-points";
import {
  getAreaPageContent,
  getAreaPagesForService,
  getPublishedAreaParams,
  getServicePageContent,
} from "@/app/data/service-content";
import {
  absoluteUrl,
  breadcrumbSchema,
  faqSchema,
  getLocation,
  getService,
  itemListSchema,
  localBusinessSchema,
  organizationSchema,
  serviceSchema,
  siteConfig,
  webPageSchema,
  whatsappLink,
} from "@/app/data/site";
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

type Props = {
  params: Promise<{
    service: string;
    location: string;
  }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return getPublishedAreaParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: serviceSlug, location: locationSlug } = await params;
  const service = getService(serviceSlug);
  const location = getLocation(locationSlug);
  const content = getAreaPageContent(serviceSlug, locationSlug);

  if (!service || !location || !content) {
    return {
      title: "Service Location Not Found",
    };
  }

  const url = `/services/${service.slug}/${location.slug}`;

  return {
    title: content.title,
    description: content.description,
    alternates: {
      canonical: absoluteUrl(url),
    },
    openGraph: {
      title: content.title,
      description: content.description,
      url: absoluteUrl(url),
      siteName: siteConfig.appName,
      images: [
        {
          url: absoluteUrl(service.image),
          width: 1200,
          height: 630,
          alt: `${service.title} work in ${location.name}`,
        },
      ],
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: content.title,
      description: content.description,
      images: [absoluteUrl(service.image)],
    },
  };
}

export default async function ServiceLocationPage({ params }: Props) {
  const { service: serviceSlug, location: locationSlug } = await params;
  const service = getService(serviceSlug);
  const location = getLocation(locationSlug);
  const serviceContent = getServicePageContent(serviceSlug);
  const areaContent = getAreaPageContent(serviceSlug, locationSlug);

  if (!service || !location || !serviceContent || !areaContent) {
    notFound();
  }

  const faqs = [...areaContent.faqs, ...serviceContent.faqs].slice(0, 5);
  const otherPublishedAreaPages = getAreaPagesForService(service.slug).filter(
    (page) => page.locationSlug !== location.slug
  );
  const sameCityAreaPages = otherPublishedAreaPages.filter((page) => {
    const otherLocation = getLocation(page.locationSlug);
    return otherLocation?.city === location.city;
  });
  const otherAreaPages = [
    ...sameCityAreaPages,
    ...otherPublishedAreaPages.filter(
      (page) => !sameCityAreaPages.includes(page)
    ),
  ].slice(0, 5);
  const relatedServices = serviceContent.relatedServiceSlugs
    .map((slug) => getService(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const servicePoint = getGmbPointForLocation(location);

  const schema = [
    organizationSchema(),
    localBusinessSchema(servicePoint),
    webPageSchema({
      path: `/services/${service.slug}/${location.slug}`,
      name: areaContent.title,
      description: areaContent.description,
      image: service.image,
    }),
    serviceSchema(service, location, servicePoint),
    faqSchema(faqs),
    itemListSchema({
      name: `${service.title} nearby and related links`,
      path: `/services/${service.slug}/${location.slug}`,
      items: [
        ...otherAreaPages.map((page) => {
          const otherLocation = getLocation(page.locationSlug);

          return {
            name: otherLocation
              ? `${service.title} in ${otherLocation.name}`
              : page.title,
            url: `/services/${page.serviceSlug}/${page.locationSlug}`,
            description: page.description,
            image: service.image,
          };
        }),
        ...relatedServices.map((related) => ({
          name: related.title,
          url: `/services/${related.slug}`,
          description: related.summary,
          image: related.image,
        })),
      ],
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: service.title, url: `/services/${service.slug}` },
      {
        name: location.name,
        url: `/services/${service.slug}/${location.slug}`,
      },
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
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div>
              <Link
                href={`/services/${service.slug}`}
                className="text-sm font-bold uppercase tracking-[0.18em] text-[#0ba7b6]"
              >
                {service.title}
              </Link>
              <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-[#073b63] md:text-6xl">
                {areaContent.title}
              </h1>
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-[#ff7a00]">
                <MapPin size={18} /> {location.name} {location.pincode}
              </p>
              <div className="mt-5 max-w-2xl space-y-4 text-base leading-7 text-[#526b78] md:text-lg md:leading-8">
                {areaContent.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {[location.city, "Photos first", "Measured fitting"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#cce2e9] bg-[#f4f8fb] px-3 py-1 text-xs font-black text-[#0b8fa4]"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(
                    `Hi, I need ${service.title} in ${location.name} ${location.pincode}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#ff7a00] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#d95f00]"
                >
                  <MessageCircle size={18} />
                  Ask for a Visit
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 rounded-md border border-[#cce2e9] px-6 py-3 text-sm font-bold text-[#0b8fa4] transition hover:border-[#0ba7b6]"
                >
                  <Phone size={18} />
                  Call {siteConfig.phone}
                </a>
              </div>
            </div>

            <figure>
              <div className="relative aspect-[5/4] overflow-hidden rounded-lg border border-[#d7e8ee] bg-[#e8f6f8]">
                <Image
                  src={service.image}
                  alt={`${service.title} in ${location.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 border-l-4 border-[#ff7a00] pl-4 text-sm leading-6 text-[#526b78]">
                {areaContent.imageCaption}
              </figcaption>
              <div className="mt-4 rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5">
                <p className="text-sm font-black text-[#073b63]">
                  Quote details
                </p>
                <p className="mt-2 text-sm leading-6 text-[#526b78]">
                  {areaContent.quoteHint}
                </p>
              </div>
              {servicePoint && (
                <div className="mt-4 rounded-lg border border-[#d7e8ee] bg-white p-5">
                  <p className="text-sm font-black text-[#073b63]">
                    Bengaluru service point
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#526b78]">
                    This area is handled through the {servicePoint.shortName}
                    point for enquiries and site visit planning.
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#143d5b]">
                    {servicePoint.address}
                  </p>
                  <a
                    href={servicePoint.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-black text-[#ff7a00]"
                  >
                    Open map
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              )}
            </figure>
          </div>
        </section>

        <section className="bg-[#e8f6f8] px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.38fr_0.62fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0ba7b6]">
                For This Area
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                What we look at before quoting
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#526b78]">
                These points change the fixing method, material choice, and
                how much access the team needs on site.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {areaContent.areaNotes.map((note) => (
                <div
                  key={note}
                  className="rounded-lg border border-[#cce2e9] bg-white p-5"
                >
                  <CheckCircle2 className="mb-3 text-[#0ba7b6]" size={20} />
                  <p className="text-sm leading-6 text-[#143d5b]">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0ba7b6]">
                Process
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                How the fitting is handled
              </h2>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {serviceContent.process.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5"
                >
                  <p className="text-sm font-black text-[#ff7a00]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-xl font-black text-[#073b63]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#526b78]">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f4f8fb] px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.38fr_0.62fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0ba7b6]">
                Materials
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                Material choices for this job
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#526b78]">
                The site check decides the final material, not a fixed package.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {serviceContent.materials.map((material) => (
                <div
                  key={material.name}
                  className="rounded-lg border border-[#d7e8ee] bg-white p-5"
                >
                  <h3 className="font-black text-[#073b63]">
                    {material.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#526b78]">
                    {material.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#073b63] px-6 py-14 text-white md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffb347]">
                Compare
              </p>
              <h2 className="mt-3 text-3xl font-black">
                Other options worth considering
              </h2>
            </div>
            <div className="overflow-x-auto border border-white/10">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="bg-white/8 text-white">
                  <tr>
                    <th className="border-b border-white/10 px-4 py-3">
                      Option
                    </th>
                    <th className="border-b border-white/10 px-4 py-3">
                      Works For
                    </th>
                    <th className="border-b border-white/10 px-4 py-3">
                      Note
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {serviceContent.comparison.map((row) => (
                    <tr key={row.option} className="border-b border-white/10">
                      <td className="px-4 py-4 font-bold text-white">
                        {row.option}
                      </td>
                      <td className="px-4 py-4 text-white/72">
                        {row.worksFor}
                      </td>
                      <td className="px-4 py-4 text-white/72">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.38fr_0.62fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0ba7b6]">
                Why Choose Us
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                We keep the advice practical
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {serviceContent.whyChoose.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5"
                >
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-[#0ba7b6]"
                    size={20}
                  />
                  <p className="text-sm leading-6 text-[#143d5b]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#e8f6f8] px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.38fr_0.62fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0ba7b6]">
                Related Pages
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                Useful nearby links
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {otherAreaPages.map((page) => {
                const otherLocation = getLocation(page.locationSlug);

                return (
                  <Link
                    key={`${page.serviceSlug}-${page.locationSlug}`}
                    href={`/services/${page.serviceSlug}/${page.locationSlug}`}
                    className="rounded-lg border border-[#cce2e9] bg-white p-5 transition hover:border-[#0ba7b6]"
                  >
                    <span className="block font-black text-[#073b63]">
                      {otherLocation?.name ?? page.title}
                    </span>
                    <span className="mt-1 block text-sm text-[#526b78]">
                      {otherLocation?.pincode ?? "Area page"}
                    </span>
                  </Link>
                );
              })}
              {relatedServices.map((related) => (
                <Link
                  key={related.slug}
                  href={`/services/${related.slug}`}
                  className="group rounded-lg border border-[#cce2e9] bg-white p-5 transition hover:border-[#ff7a00]"
                >
                  <span className="flex items-center justify-between gap-4 font-black text-[#073b63]">
                    {related.title}
                    <ArrowUpRight
                      size={18}
                      className="text-[#ff7a00] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-[#526b78]">
                    {related.summary}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-3xl font-black text-[#073b63]">
              Questions before booking
            </h2>
            <div className="mt-8 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5"
                >
                  <summary className="cursor-pointer font-bold text-[#073b63]">
                    {faq.q}
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-[#526b78]">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
