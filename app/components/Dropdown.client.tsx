"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { publishedAreaLinks } from "@/app/data/published-pages";
import { locations, services } from "@/app/data/site";

export default function DropdownClient() {
  const [open, setOpen] = useState(false);
  const [activeService, setActiveService] = useState(services[0]?.slug);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setOpen(false));
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const active =
    services.find((service) => service.slug === activeService) ?? services[0];
  const activeLocations = publishedAreaLinks
    .filter((item) => item.serviceSlug === active.slug)
    .map((item) =>
      locations.find((location) => location.slug === item.locationSlug)
    )
    .filter((location): location is NonNullable<typeof location> =>
      Boolean(location)
    );

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        aria-expanded={open}
        aria-haspopup="menu"
        className="text-sm font-medium text-[#143d5b] transition hover:text-[#ff7a00]"
        onClick={() => setOpen((value) => !value)}
      >
        Services
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute right-0 top-9 z-[90] grid w-[720px] grid-cols-[240px_1fr] overflow-hidden rounded-xl border border-[#d7e8ee] bg-white shadow-2xl"
          >
            <div className="border-r border-[#d7e8ee] bg-[#f4f8fb] p-3">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onMouseEnter={() => setActiveService(service.slug)}
                  className={`block rounded-lg px-3 py-3 text-sm font-semibold transition ${
                    active.slug === service.slug
                      ? "bg-[#0b8fa4] text-white"
                      : "text-[#143d5b] hover:bg-[#e8f6f8]"
                  }`}
                >
                  {service.title}
                </Link>
              ))}
            </div>

            <div className="p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#527887]">
                Useful Area Links
              </p>
              <div className="grid max-h-96 grid-cols-2 gap-2 overflow-y-auto pr-2">
                {activeLocations.map((location) => (
                  <Link
                    key={`${active.slug}-${location.slug}`}
                    href={`/services/${active.slug}/${location.slug}`}
                    className="rounded-lg border border-transparent px-3 py-2 text-sm text-[#143d5b] transition hover:border-[#d7e8ee] hover:bg-[#e8f6f8]"
                  >
                    <span className="block font-medium">{location.name}</span>
                    <span className="text-xs text-[#527887]">
                      {location.pincode}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
