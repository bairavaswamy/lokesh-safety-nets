import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";
import { siteConfig } from "@/app/data/site";

const socialIcons: Record<string, IconType> = {
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  Pinterest: FaPinterestP,
};

type SocialLinksProps = {
  className?: string;
  linkClassName?: string;
  showLabels?: boolean;
  iconSize?: number;
};

export default function SocialLinks({
  className = "flex flex-wrap gap-2",
  linkClassName = "grid h-10 w-10 place-items-center rounded-full border border-[#d7e8ee] text-[#0b8fa4] transition hover:border-[#ff7a00] hover:text-[#ff7a00]",
  showLabels = false,
  iconSize = 17,
}: SocialLinksProps) {
  return (
    <div className={className}>
      {siteConfig.socialLinks.map((social) => {
        const Icon = socialIcons[social.name];

        return (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${siteConfig.appName} on ${social.name}`}
            className={linkClassName}
          >
            {Icon ? <Icon aria-hidden="true" size={iconSize} /> : null}
            {showLabels && <span>{social.name}</span>}
          </a>
        );
      })}
    </div>
  );
}
