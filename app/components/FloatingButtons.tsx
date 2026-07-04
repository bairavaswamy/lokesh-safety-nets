"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { homeServicePages } from "@/app/data/home-service-pages";
import { siteConfig, whatsappLink } from "@/app/data/site";

export default function FloatingButtons() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);
  const normalizedPathname =
    pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const isStandaloneServicePage = homeServicePages.some(
    (service) => normalizedPathname === `/services/${service.slug}`
  );

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 240);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50 hidden flex-col gap-3 sm:flex">
        {isStandaloneServicePage ? (
          <Link
            href="/contact"
            aria-label="Contact details"
            className="grid h-12 w-12 place-items-center rounded-full bg-[#1c9b62] text-white shadow-xl transition hover:scale-105"
          >
            <MessageCircle size={22} />
          </Link>
        ) : (
          <a
            href={whatsappLink(`Hi, I need a quote from ${siteConfig.appName}.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid h-12 w-12 place-items-center rounded-full bg-[#1c9b62] text-white shadow-xl transition hover:scale-105"
          >
            <MessageCircle size={22} />
          </a>
        )}
        <a
          href={siteConfig.phoneHref}
          aria-label="Call now"
          className="grid h-12 w-12 place-items-center rounded-full bg-[#c73549] text-white shadow-xl transition hover:scale-105"
        >
          <Phone size={21} />
        </a>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className={`grid h-12 w-12 place-items-center rounded-full border border-[#dfe5d2] bg-white text-[#546a2f] shadow-xl transition ${
            showTop ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <ArrowUp size={21} />
        </button>
      </div>

      <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-2 gap-2 rounded-xl border border-white/20 bg-[#20221c]/92 p-2 shadow-2xl backdrop-blur sm:hidden">
        {isStandaloneServicePage ? (
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#1c9b62] px-3 text-sm font-black text-white"
          >
            <MessageCircle size={18} />
            Contact
          </Link>
        ) : (
          <a
            href={whatsappLink(`Hi, I need a quote from ${siteConfig.appName}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#1c9b62] px-3 text-sm font-black text-white"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
        )}
        <a
          href={siteConfig.phoneHref}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#c73549] px-3 text-sm font-black text-white"
        >
          <Phone size={18} />
          Call
        </a>
      </div>
    </>
  );
}
