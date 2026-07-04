import { siteConfig, whatsappLink } from "@/app/data/site";

export default function PremiumCTA() {
  return (
    <a
      href={whatsappLink(`Hi, I need a free quote from ${siteConfig.appName}.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-lg bg-[#c73549] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#c73549]/20 transition hover:bg-[#9f2537]"
    >
      Get Free Quote
    </a>
  );
}
