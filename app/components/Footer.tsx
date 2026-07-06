import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import SocialLinks from "@/app/components/SocialLinks";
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
    <footer className="border-t border-[#d7e8ee] bg-[#073b63] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <Link href="/" className="mb-4 inline-flex">
            <Image
              src={siteConfig.logo}
              alt={`${siteConfig.appName} logo`}
              width={264}
              height={63}
              className="h-auto w-[240px] rounded-lg bg-white p-2"
            />
          </Link>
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
                  className="text-white/70 transition hover:text-[#ff7a00]"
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
              className="flex items-center gap-2 transition hover:text-[#ff7a00]"
            >
              <Phone size={16} /> {siteConfig.phone}
            </a>
            <a
              href={siteConfig.secondaryPhoneHref}
              className="flex items-center gap-2 transition hover:text-[#ff7a00]"
            >
              <Phone size={16} /> {siteConfig.secondaryPhone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 transition hover:text-[#ff7a00]"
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
          <div className="mt-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-white/45">
              Social
            </p>
            <SocialLinks
              linkClassName="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-[#ff7a00] hover:text-[#ff7a00]"
            />
          </div>
          {hideWhatsapp ? (
            <Link
              href="/contact"
              className="mt-5 inline-block rounded-lg bg-[#ff7a00] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d95f00]"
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
              className="mt-5 inline-block rounded-lg bg-[#ff7a00] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d95f00]"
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
