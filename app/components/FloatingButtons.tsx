"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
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
      <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:right-5">
        <a
          href={siteConfig.phoneHref}
          aria-label="Call now"
          className="grid h-12 w-12 place-items-center rounded-full bg-[#ff7a00] text-white shadow-xl transition hover:scale-105"
        >
          <Phone size={21} />
        </a>
        {isStandaloneServicePage ? (
          <Link
            href="/contact"
            aria-label="Contact details"
            className="grid h-12 w-12 place-items-center rounded-full bg-[#0ba7b6] text-white shadow-xl transition hover:scale-105"
          >
            <MessageCircle size={22} />
          </Link>
        ) : (
          <a
            href={whatsappLink(`Hi, I need a quote from ${siteConfig.appName}.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition hover:scale-105"
          >
            <FaWhatsapp size={25} />
          </a>
        )}
        {showTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="grid h-12 w-12 place-items-center rounded-full border border-[#d7e8ee] bg-white text-[#0b8fa4] shadow-xl transition hover:scale-105"
          >
            <ArrowUp size={21} />
          </button>
        )}
      </div>
    </>
  );
}
