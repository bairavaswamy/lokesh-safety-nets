import type { Metadata } from "next";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import {
  absoluteUrl,
  breadcrumbSchema,
  localBusinessSchema,
  organizationSchema,
  services,
  siteConfig,
  webPageSchema,
  whatsappLink,
} from "@/app/data/site";
import { Award, Ruler, ShieldCheck, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the safety net and invisible grill installation team serving Bangalore, Mysuru, and Mangalore locations.",
  alternates: {
    canonical: absoluteUrl("/about"),
  },
  openGraph: {
    title: `About ${siteConfig.appName}`,
    description:
      "Focused installation for balcony nets, pigeon nets, invisible grills, sports nets, and bird spikes.",
    url: absoluteUrl("/about"),
    siteName: siteConfig.appName,
    images: [
      {
        url: absoluteUrl(siteConfig.image),
        width: 1200,
        height: 630,
        alt: `${siteConfig.appName} work`,
      },
    ],
    type: "website",
    locale: "en_IN",
  },
};

export default function AboutPage() {
  const schema = [
    organizationSchema(),
    localBusinessSchema(),
    webPageSchema({
      path: "/about",
      name: `About ${siteConfig.appName}`,
      description:
        "About the team handling balcony safety nets, pigeon safety nets, invisible grills, sports nets, and bird spike installation.",
      type: "AboutPage",
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "About", url: "/about" },
    ]),
  ];

  const values = [
    {
      icon: ShieldCheck,
      title: "Safety first",
      text: "Every plan starts with site measurement, fall-risk checks, and the right installation method.",
    },
    {
      icon: Ruler,
      title: "Custom fit",
      text: "Nets, grills, and spikes are measured for the actual balcony, ledge, terrace, or practice area.",
    },
    {
      icon: Wrench,
      title: "Clean fixing",
      text: "The team focuses on neat anchors, tidy alignment, and finish that suits daily home use.",
    },
    {
      icon: Award,
      title: "Service focus",
      text: "The service catalog stays focused on the installation categories customers ask for most.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f8fb] text-[#073b63]">
      <Navbar />

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0ba7b6]">
              About
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight text-[#073b63] md:text-6xl">
              Focused safety installation for homes and apartments
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#526b78]">
              {siteConfig.appName} provides balcony safety nets, pigeon safety
              nets, invisible grills, sports nets, and bird spikes installation
              across Bengaluru, Mysuru, Mangalore, and nearby service areas.
            </p>
          </div>
        </section>

        <section className="px-6 py-14">
          <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-lg border border-[#d7e8ee] bg-white p-5"
              >
                <Icon className="mb-3 text-[#ff7a00]" size={24} />
                <h2 className="font-bold text-[#073b63]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#526b78]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#e8f6f8] px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-[#073b63]">
                What we install
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#526b78]">
                Choose from the core services below and pair any service with
                your nearest service area.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <a
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="rounded-lg border border-[#cce2e9] bg-white p-4 transition hover:border-[#0ba7b6]"
                >
                  <span className="font-semibold text-[#073b63]">
                    {service.title}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-[#526b78]">
                    {service.summary}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
            {[
              {
                title: "Focused catalogue",
                text: "The service list stays tight so customers can choose the right fitting without confusion.",
              },
              {
                title: "Area-aware advice",
                text: "Suggestions change with the building type, access, surface, and common use of the space.",
              },
              {
                title: "Simple communication",
                text: "Photos, pincode, and a short note are enough to start a useful quote conversation.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-[#d7e8ee] bg-white p-8"
              >
                <h2 className="text-xl font-black text-[#073b63]">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#526b78]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#073b63] px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-bold">Need a site visit?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/70">
            Send your service requirement and location pincode to start.
          </p>
          <a
            href={whatsappLink(
              `Hi, I need a site visit from ${siteConfig.appName}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-lg bg-[#ff7a00] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d95f00]"
          >
            Chat on WhatsApp
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
