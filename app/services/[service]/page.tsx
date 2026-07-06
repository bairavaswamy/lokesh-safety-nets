import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import {
  getHomeServicePageContent,
  homeServicePages,
  type HomeServicePageContent,
} from "@/app/data/home-service-pages";
import {
  getAreaPageContent,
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
  services,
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
  }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return [
    ...services.map((service) => ({
      service: service.slug,
    })),
    ...homeServicePages.map((service) => ({
      service: service.slug,
    })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: serviceSlug } = await params;
  const standaloneContent = getHomeServicePageContent(serviceSlug);

  if (standaloneContent) {
    const url = `/services/${standaloneContent.slug}`;

    return {
      title: standaloneContent.title,
      description: standaloneContent.description,
      keywords: [
        standaloneContent.shortTitle,
        standaloneContent.title,
        "safety net fitting",
        "net installation",
        "protective netting",
      ],
      alternates: {
        canonical: absoluteUrl(url),
      },
      openGraph: {
        title: standaloneContent.title,
        description: standaloneContent.description,
        url: absoluteUrl(url),
        siteName: siteConfig.appName,
        images: [
          {
            url: absoluteUrl(standaloneContent.image),
            width: 1200,
            height: 900,
            alt: standaloneContent.heroAlt,
          },
        ],
        type: "website",
        locale: "en_IN",
      },
      twitter: {
        card: "summary_large_image",
        title: standaloneContent.title,
        description: standaloneContent.description,
        images: [absoluteUrl(standaloneContent.image)],
      },
    };
  }

  const service = getService(serviceSlug);
  const content = getServicePageContent(serviceSlug);

  if (!service || !content) {
    return {
      title: "Service Not Found",
    };
  }

  const description = content.intro.join(" ");
  const url = `/services/${service.slug}`;

  return {
    title: content.title,
    description,
    alternates: {
      canonical: absoluteUrl(url),
    },
    openGraph: {
      title: content.title,
      description,
      url: absoluteUrl(url),
      siteName: siteConfig.appName,
      images: [
        {
          url: absoluteUrl(service.image),
          width: 1200,
          height: 900,
          alt: content.imageAlt,
        },
      ],
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: content.title,
      description,
      images: [absoluteUrl(service.image)],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { service: serviceSlug } = await params;
  const standaloneContent = getHomeServicePageContent(serviceSlug);

  if (standaloneContent) {
    return <StandaloneServicePage content={standaloneContent} />;
  }

  const service = getService(serviceSlug);
  const content = getServicePageContent(serviceSlug);

  if (!service || !content) {
    notFound();
  }

  const featuredAreas = content.featuredAreaSlugs
    .map((locationSlug) => {
      const page = getAreaPageContent(service.slug, locationSlug);
      const location = getLocation(locationSlug);

      if (!page || !location) {
        return null;
      }

      return { page, location };
    })
    .filter(
      (
        item
      ): item is {
        page: NonNullable<ReturnType<typeof getAreaPageContent>>;
        location: NonNullable<ReturnType<typeof getLocation>>;
      } => Boolean(item)
    );

  const relatedServices = content.relatedServiceSlugs
    .map((slug) => getService(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const schema = [
    organizationSchema(),
    localBusinessSchema(),
    webPageSchema({
      path: `/services/${service.slug}`,
      name: content.title,
      description: content.intro.join(" "),
      image: service.image,
    }),
    serviceSchema(service),
    faqSchema(content.faqs),
    itemListSchema({
      name: `${service.title} useful area links`,
      path: `/services/${service.slug}`,
      items: featuredAreas.map(({ page, location }) => ({
        name: `${service.title} in ${location.name}`,
        url: `/services/${page.serviceSlug}/${page.locationSlug}`,
        description: page.description,
        image: service.image,
      })),
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: service.title, url: `/services/${service.slug}` },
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
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                {content.eyebrow}
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-[#073b63] md:text-6xl">
                {content.title}
              </h1>
              <div className="mt-5 max-w-2xl space-y-4 text-base leading-7 text-[#526b78] md:text-lg md:leading-8">
                {content.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Photos first", "Measured on site", "Clean finish"].map(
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

              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {service.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-sm leading-6 text-[#143d5b]"
                  >
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-[#0ba7b6]"
                      size={18}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(
                    `Hi, I need details for ${service.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#ff7a00] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#d95f00]"
                >
                  <MessageCircle size={18} />
                  Ask for a Visit
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 rounded-md border border-[#cce2e9] px-5 py-3 text-sm font-bold text-[#0b8fa4] transition hover:border-[#0ba7b6]"
                >
                  <Phone size={18} />
                  Call {siteConfig.phone}
                </a>
              </div>
            </div>

            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#d7e8ee] bg-[#e8f6f8]">
                <Image
                  src={service.image}
                  alt={content.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 border-l-4 border-[#ff7a00] pl-4 text-sm leading-6 text-[#526b78]">
                {content.imageCaption}
              </figcaption>
              <div className="mt-4 rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5">
                <p className="text-sm font-black text-[#073b63]">
                  Faster quote
                </p>
                <p className="mt-2 text-sm leading-6 text-[#526b78]">
                  Send one wide photo, one close photo of the fixing side, and
                  your pincode or nearby landmark.
                </p>
              </div>
            </figure>
          </div>
        </section>

        <section className="bg-[#e8f6f8] px-6 py-14 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                Site Check
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                What we look at before fitting
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#526b78]">
                The right fitting depends on the opening, the surface, the
                access, and how the space is used after the work is done.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {content.process.map((step, index) => (
                <article
                  key={step.title}
                  className="rounded-lg border border-[#cce2e9] bg-white p-5"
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
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.34fr_0.66fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                Material Choice
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                Chosen after the opening is checked
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#526b78]">
                Size, exposure, wall strength, daily use, and access all change
                what should be fitted.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {content.materials.map((material) => (
                <article
                  key={material.name}
                  className="rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5"
                >
                  <h3 className="font-black text-[#073b63]">
                    {material.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#526b78]">
                    {material.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#073b63] px-6 py-14 text-white md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#ffb347]">
                Compare
              </p>
              <h2 className="mt-3 text-3xl font-black">
                When another option makes more sense
              </h2>
            </div>
            <div className="overflow-x-auto rounded-lg border border-white/10">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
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
                  {content.comparison.map((row) => (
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

        <section className="bg-[#f4f8fb] px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.34fr_0.66fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                Working Style
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                Plain advice before work starts
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {content.whyChoose.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-lg border border-[#d7e8ee] bg-white p-5"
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

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.34fr_0.66fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                Area Links
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                Useful area links for this work
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#526b78]">
                Start with a nearby area when the site condition, access, or
                building type is close to what you need.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {featuredAreas.map(({ page, location }) => (
                <Link
                  key={`${page.serviceSlug}-${page.locationSlug}`}
                  href={`/services/${page.serviceSlug}/${page.locationSlug}`}
                  className="group rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5 transition hover:border-[#0ba7b6] hover:bg-[#e8f6f8]"
                >
                  <span className="flex items-start justify-between gap-4 font-black text-[#073b63]">
                    {location.name}
                    <MapPin
                      size={18}
                      className="mt-0.5 shrink-0 text-[#ff7a00]"
                    />
                  </span>
                  <span className="mt-1 block text-sm text-[#526b78]">
                    {location.pincode}
                  </span>
                  <span className="mt-3 block text-sm leading-6 text-[#526b78]">
                    {page.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#e8f6f8] px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.34fr_0.66fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                Related Work
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                Services often planned together
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedServices.map((related) => (
                <Link
                  key={related.slug}
                  href={`/services/${related.slug}`}
                  className="group overflow-hidden rounded-lg border border-[#cce2e9] bg-white transition hover:border-[#ff7a00]"
                >
                  <div className="relative aspect-[16/9] bg-[#d7e8ee]">
                    <Image
                      src={related.image}
                      alt={related.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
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
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-4xl">
            <p className="text-center text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
              Questions
            </p>
            <h2 className="mt-3 text-center text-3xl font-black text-[#073b63]">
              What people ask before booking
            </h2>
            <div className="mt-8 space-y-3">
              {content.faqs.map((faq) => (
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

function StandaloneServicePage({
  content,
}: {
  content: HomeServicePageContent;
}) {
  const relatedPages = content.relatedSlugs
    .map((slug) => {
      const standalone = getHomeServicePageContent(slug);

      if (standalone) {
        return {
          title: standalone.shortTitle,
          summary: standalone.summary,
          image: standalone.image,
          href: `/services/${standalone.slug}`,
        };
      }

      const service = getService(slug);

      if (!service) {
        return null;
      }

      return {
        title: service.title,
        summary: service.summary,
        image: service.image,
        href: `/services/${service.slug}`,
      };
    })
    .filter(
      (
        item
      ): item is {
        title: string;
        summary: string;
        image: string;
        href: string;
      } => Boolean(item)
    );

  const schema = [
    organizationSchema(),
    webPageSchema({
      path: `/services/${content.slug}`,
      name: content.title,
      description: content.description,
      image: content.image,
    }),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${absoluteUrl(`/services/${content.slug}`)}#service`,
      name: content.title,
      serviceType: content.shortTitle,
      provider: {
        "@type": "Organization",
        "@id": `${siteConfig.siteUrl}/#organization`,
      },
      description: content.description,
    },
    faqSchema(content.faqs),
    itemListSchema({
      name: `${content.shortTitle} related work`,
      path: `/services/${content.slug}`,
      items: relatedPages.map((related) => ({
        name: related.title,
        url: related.href,
        description: related.summary,
        image: related.image,
      })),
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: content.shortTitle, url: `/services/${content.slug}` },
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
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                Service Detail
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-[#073b63] md:text-6xl">
                {content.title}
              </h1>
              <div className="mt-5 max-w-2xl space-y-4 text-base leading-7 text-[#526b78] md:text-lg md:leading-8">
                {content.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Photos first", "Fit checked", "No forced package"].map(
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
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 rounded-md bg-[#ff7a00] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#d95f00]"
                >
                  <Phone size={18} />
                  Call {siteConfig.phone}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md border border-[#cce2e9] px-5 py-3 text-sm font-bold text-[#0b8fa4] transition hover:border-[#0ba7b6]"
                >
                  Contact Page
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>

            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#d7e8ee] bg-[#e8f6f8]">
                <Image
                  src={content.image}
                  alt={content.heroAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 border-l-4 border-[#ff7a00] pl-4 text-sm leading-6 text-[#526b78]">
                {content.imageCaption}
              </figcaption>
              <div className="mt-4 rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5">
                <p className="text-sm font-black text-[#073b63]">
                  What to share
                </p>
                <p className="mt-2 text-sm leading-6 text-[#526b78]">
                  Send one wide photo, one close photo of the fixing side, and
                  a short note about the main concern.
                </p>
              </div>
            </figure>
          </div>
        </section>

        <section className="bg-[#e8f6f8] px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.34fr_0.66fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                Best For
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                Where this fitting makes sense
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {content.bestFor.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-lg border border-[#cce2e9] bg-white p-5"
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

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                Process
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                How the fitting is planned
              </h2>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {content.process.map((step, index) => (
                <article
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
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f4f8fb] px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.34fr_0.66fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                Materials
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                Chosen after checking the opening
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {content.materials.map((material) => (
                <article
                  key={material.name}
                  className="rounded-lg border border-[#d7e8ee] bg-white p-5"
                >
                  <h3 className="font-black text-[#073b63]">
                    {material.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#526b78]">
                    {material.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#073b63] px-6 py-14 text-white md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#ffb347]">
                Compare
              </p>
              <h2 className="mt-3 text-3xl font-black">
                Pick the right approach
              </h2>
            </div>
            <div className="overflow-x-auto rounded-lg border border-white/10">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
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
                  {content.comparison.map((row) => (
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
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.34fr_0.66fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                Before Booking
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                Details that change the fitting
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {content.notes.map((item) => (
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

        {relatedPages.length > 0 && (
          <section className="bg-[#e8f6f8] px-6 py-14 md:py-20">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.34fr_0.66fr]">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
                  Related Work
                </p>
                <h2 className="mt-3 text-3xl font-black text-[#073b63]">
                  Pages worth checking next
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedPages.map((related) => (
                  <Link
                    key={related.href}
                    href={related.href}
                    className="group overflow-hidden rounded-lg border border-[#cce2e9] bg-white transition hover:border-[#ff7a00]"
                  >
                    <div className="relative aspect-[16/9] bg-[#d7e8ee]">
                      <Image
                        src={related.image}
                        alt={related.title}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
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
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-4xl">
            <p className="text-center text-sm font-bold uppercase tracking-[0.14em] text-[#0ba7b6]">
              Questions
            </p>
            <h2 className="mt-3 text-center text-3xl font-black text-[#073b63]">
              What people ask before booking
            </h2>
            <div className="mt-8 space-y-3">
              {content.faqs.map((faq) => (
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

      <Footer hideAddress hideWhatsapp />
    </div>
  );
}
