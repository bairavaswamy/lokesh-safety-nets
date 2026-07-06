import { siteConfig, whatsappLink } from "@/app/data/site";

export default function PremiumCTA() {
  return (
    <a
      href={whatsappLink(`Hi, I need a free quote from ${siteConfig.appName}.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-lg bg-[#ff7a00] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#ff7a00]/20 transition hover:bg-[#d95f00]"
    >
      Get Free Quote
    </a>
  );
}
