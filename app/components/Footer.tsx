import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { bangaloreGmbPoints } from "@/app/data/gmb-points";
import {
  services,
  siteConfig,
  whatsappLink,
} from "@/app/data/site";

type FooterProps = {
  hideAddress?: boolean;
  hideWhatsapp?: boolean;
};

export default function Footer({
  hideAddress = false,
  hideWhatsapp = false,
}: FooterProps) {
  const year = new Date().getFullYear();
  const bangalorePointNames = bangaloreGmbPoints
    .map((point) => point.shortName)
    .join(" and ");

  return (
    <footer className="border-t border-[#dfe5d2] bg-[#20221c] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#c73549] text-sm font-bold">
              {siteConfig.shortName}
            </span>
            <div>
              <p className="font-bold">{siteConfig.appName}</p>
              <p className="text-sm text-white/55">
                Safety nets, grills and spikes
              </p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-6 text-white/65">
            Safety nets, grills, sports nets, and bird-control fittings for
            homes, flats, terraces, and utility spaces.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-white/55">
            Services
          </h3>
          <ul className="space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-white/70 transition hover:text-[#c73549]"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-white/55">
            Contact
          </h3>
          <div className="space-y-3 text-sm text-white/70">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-2 transition hover:text-[#c73549]"
            >
              <Phone size={16} /> {siteConfig.phone}
            </a>
            <a
              href={siteConfig.secondaryPhoneHref}
              className="flex items-center gap-2 transition hover:text-[#c73549]"
            >
              <Phone size={16} /> {siteConfig.secondaryPhone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 transition hover:text-[#c73549]"
            >
              <Mail size={16} /> {siteConfig.email}
            </a>
            {!hideAddress && (
              <p className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                Bengaluru service points: {bangalorePointNames}
              </p>
            )}
          </div>
          {hideWhatsapp ? (
            <Link
              href="/contact"
              className="mt-5 inline-block rounded-lg bg-[#c73549] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#9f2537]"
            >
              Contact Details
            </Link>
          ) : (
            <a
              href={whatsappLink(
                `Hi, I need a quote from ${siteConfig.appName}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-lg bg-[#c73549] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#9f2537]"
            >
              Chat on WhatsApp
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            Copyright {year} {siteConfig.appName}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
