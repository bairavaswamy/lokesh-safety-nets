"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, Phone, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { homeServicePages } from "@/app/data/home-service-pages";
import { publishedAreaLinks } from "@/app/data/published-pages";
import {
  locations,
  services,
  siteConfig,
  whatsappLink,
} from "@/app/data/site";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function MenuClient({ open, onClose }: Props) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [activeService, setActiveService] = useState<string | null>(
    services[0]?.slug ?? null
  );
  const normalizedPathname =
    pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const isStandaloneServicePage = homeServicePages.some(
    (service) => normalizedPathname === `/services/${service.slug}`
  );

  const suggestions = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return [];

    return [
      ...services.flatMap((service) => [
        {
          label: service.title,
          url: `/services/${service.slug}`,
        },
        ...publishedAreaLinks.flatMap((item) => {
          if (item.serviceSlug !== service.slug) return [];

          const location = locations.find(
            (candidate) => candidate.slug === item.locationSlug
          );

          if (!location) return [];

          return {
            label: `${service.title} - ${location.name} ${location.pincode}`,
            url: `/services/${service.slug}/${location.slug}`,
          };
        }),
      ]),
      ...homeServicePages.map((service) => ({
        label: service.shortTitle,
        url: `/services/${service.slug}`,
      })),
    ]
      .filter((item) => item.label.toLowerCase().includes(value))
      .slice(0, 10);
  }, [query]);

  const getPublishedLocations = (serviceSlug: string) =>
    publishedAreaLinks
      .filter((item) => item.serviceSlug === serviceSlug)
      .map((item) =>
        locations.find((location) => location.slug === item.locationSlug)
      )
      .filter((location): location is NonNullable<typeof location> =>
        Boolean(location)
      );

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            aria-label="Close menu overlay"
            className="fixed inset-0 z-[95] bg-[#061a2a]/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 210 }}
            className="site-nav-panel fixed left-0 top-0 z-[100] h-full w-[min(90vw,380px)] overflow-y-auto border-r border-white/10 bg-[#073b63] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
                <div>
                  <Image
                    src={siteConfig.logo}
                    alt={`${siteConfig.appName} logo`}
                    width={224}
                    height={53}
                    className="h-auto w-[210px] rounded-lg bg-white p-2"
                  />
                  <p className="mt-2 text-xs text-white/60">
                    Safety net enquiries and area links
                  </p>
                </div>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-lg bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 px-5 py-5">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50"
                />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search services or pincodes"
                  className="h-11 w-full rounded-lg border border-white/10 bg-white/10 pl-10 pr-3 text-sm outline-none focus:border-[#0ba7b6]"
                />
                {suggestions.length > 0 && (
                  <div className="mt-2 max-h-72 overflow-y-auto rounded-lg border border-white/10 bg-[#0b4778] p-2">
                    {suggestions.map((item) => (
                      <Link
                        key={item.url}
                        href={item.url}
                        onClick={onClose}
                        className="block rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/10"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <nav className="grid gap-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                      pathname === item.href
                        ? "bg-[#ff7a00] text-white"
                        : "text-white/80 hover:bg-white/10"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-white/50">
                  Services
                </p>
                <div className="space-y-2">
                  {services.map((service) => {
                    const isActive = activeService === service.slug;

                    return (
                      <div key={service.slug} className="rounded-lg bg-white/5">
                        <button
                          onClick={() =>
                            setActiveService(isActive ? null : service.slug)
                          }
                          className="flex w-full items-center justify-between px-3 py-3 text-left text-sm font-semibold"
                        >
                          {service.title}
                          <ChevronDown
                            size={16}
                            className={`transition ${
                              isActive ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isActive && (
                          <div className="max-h-60 overflow-y-auto border-t border-white/10 px-3 py-2">
                            <Link
                              href={`/services/${service.slug}`}
                              onClick={onClose}
                              className="mb-2 block rounded-md bg-white/10 px-3 py-2 text-sm"
                            >
                              View {service.title}
                            </Link>
                            {getPublishedLocations(service.slug).map((location) => (
                              <Link
                                key={`${service.slug}-${location.slug}`}
                                href={`/services/${service.slug}/${location.slug}`}
                                onClick={onClose}
                                className="block rounded-md px-3 py-2 text-sm text-white/70 hover:bg-white/10"
                              >
                                {location.name} - {location.pincode}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 grid grid-cols-3 gap-2 border-t border-white/10 bg-[#073b63] p-4 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2"
              >
                <Phone size={16} /> Call
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2"
              >
                <Mail size={16} /> Mail
              </a>
              {isStandaloneServicePage ? (
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="rounded-lg bg-[#ff7a00] px-3 py-2 text-center font-semibold"
                >
                  Contact
                </Link>
              ) : (
                <a
                  href={whatsappLink(
                    `Hi, I need service details from ${siteConfig.appName}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#ff7a00] px-3 py-2 text-center font-semibold"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
