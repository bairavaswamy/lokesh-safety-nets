import Image from "next/image";
import Link from "next/link";
import Footer from "@/app/components/Footer";
import HeroCarousel from "@/app/components/HeroCarousel";
import ServicesCards from "@/app/components/HeroCards";
import Navbar from "@/app/components/Navbar";
import { homeServicePages } from "@/app/data/home-service-pages";
import {
  itemListSchema,
  localBusinessSchema,
  organizationSchema,
  services,
  siteConfig,
  webPageSchema,
  websiteSchema,
  whatsappLink,
} from "@/app/data/site";
import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Clock,
  Eye,
  MapPin,
  MessageCircle,
  PhoneCall,
  Ruler,
  ShieldCheck,
  Target,
} from "lucide-react";

const steps = [
  {
    title: "Send the opening",
    text: "Share photos, the service you need, and the pincode or nearby landmark.",
  },
  {
    title: "Measure and suggest",
    text: "We check size, surface, access, and whether a net, grill, spike row, or sports layout fits better.",
  },
  {
    title: "Fit cleanly",
    text: "The work is finished with tidy edges, simple care notes, and no unnecessary coverage.",
  },
];

const tickerText =
  "Call for site visit slots | Send photos on WhatsApp | Second number 85220 76749 | Balcony, duct, window, terrace and sports net work";

const trustStats = [
  {
    title: "Bangalore, Mysuru & Mangalore",
    text: "Installation support for homes, apartments, terraces, and utility spaces across all three cities.",
    icon: MapPin,
  },
  {
    title: "Photo Check Before Visit",
    text: "Share balcony, window, duct, or terrace photos on WhatsApp before scheduling a measurement.",
    icon: Camera,
  },
  {
    title: "Daily 8 AM-9 PM Response",
    text: "Call or message any day for quick safety net and invisible grill installation support.",
    icon: Clock,
  },
  {
    title: "Main & Alternate Calls",
    text: "Reach us on either number for faster quotes, photo checks, and booking updates.",
    icon: PhoneCall,
  },
];

const fitGuide = [
  {
    need: "Open balcony, children, pets, or railing gaps",
    service: "Balcony Safety Nets",
    href: "/services/balcony-safety-nets",
    note: "Best when the whole opening needs a light safety layer.",
  },
  {
    need: "Pigeons entering ducts, shafts, or utility corners",
    service: "Pigeon Safety Nets",
    href: "/services/pigeon-safety-nets",
    note: "Best when birds enter a space, not just sit on a ledge.",
  },
  {
    need: "Window or balcony safety with a cleaner permanent finish",
    service: "Invisible Grills",
    href: "/services/invisible-grills",
    note: "Best when the view matters and the side support is strong.",
  },
  {
    need: "Terrace cricket, coaching, or ball escaping the play area",
    service: "Sports Nets",
    href: "/services/sports-nets",
    note: "Best when repeated ball impact and height matter.",
  },
  {
    need: "Birds sitting on ledges, signboards, AC tops, or parapets",
    service: "Bird Spikes",
    href: "/services/bird-spikes-installation",
    note: "Best for narrow landing points, not open balcony entry.",
  },
];

const purposeBlocks = [
  {
    title: "Vision",
    text: "Make safety work look neat, feel simple, and last through daily use.",
    icon: Eye,
  },
  {
    title: "Mission",
    text: "Measure honestly, suggest what fits, and avoid extra coverage where it is not needed.",
    icon: Target,
  },
  {
    title: "Work Standard",
    text: "Clear photos first, careful site checks, tidy edges, and simple care notes.",
    icon: ShieldCheck,
  },
];

const homeRequestCards = homeServicePages.map((page) => ({
  title: page.shortTitle,
  text: page.summary,
  image: page.image,
  href: `/services/${page.slug}`,
}));

export default function Page() {
  const schema = [
    organizationSchema(),
    websiteSchema(),
    localBusinessSchema(),
    webPageSchema({
      path: "/",
      name: `${siteConfig.appName} safety net installation`,
      description:
        "Safety nets, pigeon control, invisible grills, sports nets, and bird spike fitting for homes, apartments, terraces, and utility spaces.",
    }),
    itemListSchema({
      name: "Main safety services",
      path: "/#services",
      items: services.map((service) => ({
        name: service.title,
        url: `/services/${service.slug}`,
        description: service.summary,
        image: service.image,
      })),
    }),
    itemListSchema({
      name: "Home safety service details",
      path: "/#home-requests",
      items: homeServicePages.map((service) => ({
        name: service.shortTitle,
        url: `/services/${service.slug}`,
        description: service.summary,
        image: service.image,
      })),
    }),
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

        <HeroCarousel />

        <div className="offer-ticker border-y border-[#d7e8ee] bg-[#073b63] text-white">
          <div className="offer-ticker-track text-sm font-bold">
            {[0, 1, 2, 3].map((item) => (
              <span
                key={item}
                className="offer-ticker-item"
                aria-hidden={item > 0}
              >
                {siteConfig.phone} | {tickerText}
              </span>
            ))}
          </div>
        </div>

        <section className="bg-[#f4f8fb] px-6 py-8">
          <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustStats.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="flex gap-3 rounded-lg border border-[#d7e8ee] bg-white p-4"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#e8f6f8] text-[#0b8fa4]">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h2 className="text-sm font-black text-[#073b63]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-5 text-[#526b78]">
                      {item.text}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <div id="services">
          <ServicesCards />
        </div>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.36fr_0.64fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.14em] text-[#0ba7b6]">
                Match The Work
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63] md:text-5xl">
                Start with the problem, not the product.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#526b78]">
                A balcony opening, duct entry, window, terrace, and narrow
                ledge all need different planning.
              </p>
            </div>

            <div className="grid gap-3">
              {fitGuide.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group grid gap-4 rounded-lg border border-[#d7e8ee] bg-white p-5 transition hover:border-[#ff7a00] md:grid-cols-[0.45fr_0.55fr]"
                >
                  <div>
                    <p className="text-sm font-black text-[#073b63]">
                      {item.need}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#526b78]">
                      {item.note}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-4 rounded-lg bg-[#e8f6f8] px-4 py-3">
                    <span className="text-sm font-black text-[#0b8fa4]">
                      {item.service}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-[#ff7a00] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section
          id="home-requests"
          className="bg-[#e8f6f8] px-6 py-14 md:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-black uppercase tracking-[0.14em] text-[#0ba7b6]">
                  Home Services
                </p>
                <h2 className="mt-3 text-3xl font-black text-[#073b63] md:text-5xl">
                  Quick pages for specific openings.
                </h2>
                <p className="mt-4 text-sm leading-6 text-[#526b78]">
                  Short pages for the exact type of opening or safety concern,
                  from duct covers to pet and terrace protection.
                </p>
              </div>
              <Link
                href="/services/duct-area-nets"
                className="inline-flex w-max items-center gap-2 rounded-md bg-[#073b63] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#143d5b]"
              >
                Start With Duct Nets
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="mt-8 grid auto-rows-[220px] gap-3 md:grid-cols-2 lg:grid-cols-12">
              {homeRequestCards.map((card, index) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className={`group relative overflow-hidden rounded-lg bg-[#073b63] text-white ${
                    index === 0
                      ? "lg:col-span-6 lg:row-span-2"
                      : index < 3
                        ? "lg:col-span-3"
                        : "lg:col-span-3"
                  }`}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(32,34,28,0.1)_0%,rgba(32,34,28,0.82)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="text-xs font-black uppercase tracking-[0.14em] text-[#ffb347]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-2 flex items-start justify-between gap-4">
                      <span>
                        <span className="block text-xl font-black">
                          {card.title}
                        </span>
                        <span className="mt-2 block max-w-sm text-sm leading-6 text-white/72">
                          {card.text}
                        </span>
                      </span>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/14 text-[#ffb347] backdrop-blur">
                        <ArrowUpRight size={18} />
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f4f8fb] px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.35fr_0.65fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.14em] text-[#0ba7b6]">
                How It Works
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63] md:text-5xl">
                Three details are enough to start.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#526b78]">
                Service type, photos, and pincode help us reply before a
                site visit.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {steps.map((step, index) => (
                <article
                  key={step.title}
                  className="rounded-lg border border-[#d7e8ee] bg-white p-5"
                >
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-full bg-[#0b8fa4] text-sm font-black text-white">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-black text-[#073b63]">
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
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.14em] text-[#ff7a00]">
                Vision & Mission
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#073b63] md:text-5xl">
                Simple work, clear choices.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#526b78]">
                We want the fitting to solve the real problem and still keep
                the space easy to use.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {purposeBlocks.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5"
                  >
                    <div className="mb-5 grid h-11 w-11 place-items-center rounded-full bg-[#073b63] text-[#ffb347]">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-xl font-black text-[#073b63]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#526b78]">
                      {item.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#073b63] px-6 py-14 text-white md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-[#ffb347]">
                <ShieldCheck size={18} />
                Ready to check your site
              </p>
              <h2 className="mt-3 text-3xl font-black md:text-5xl">
                Send photos before booking a visit.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/70">
                We will tell you what looks suitable, what details still need a
                site check, and what to keep ready for measurement.
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/8 p-5">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "Service needed",
                  "Pincode or landmark",
                  "Two clear photos",
                ].map((item) => (
                  <div key={item} className="flex gap-2 text-sm text-white/78">
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-[#ffb347]"
                      size={18}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(
                    `Hi, I want to share photos for a safety net fitting.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#ff7a00] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#d95f00]"
                >
                  <MessageCircle size={18} />
                  Send on WhatsApp
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <Ruler size={18} />
                  Measurement Help
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
