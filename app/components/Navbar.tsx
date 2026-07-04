"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { homeServicePages } from "@/app/data/home-service-pages";
import { publishedAreaLinks } from "@/app/data/published-pages";
import {
  locations,
  services,
  siteConfig,
  whatsappLink,
} from "@/app/data/site";

const MenuClient = dynamic(() => import("./Menu.client"), { ssr: false });
const DropdownClient = dynamic(() => import("./Dropdown.client"), {
  ssr: false,
});

type SearchItem = {
  label: string;
  url: string;
};

function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      const id = window.requestAnimationFrame(() => setDark(true));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  useEffect(() => {
    router.prefetch("/about");
    router.prefetch("/projects");
    router.prefetch("/blog");
    router.prefetch("/contact");
  }, [router]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const searchIndex = useMemo<SearchItem[]>(() => {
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
    ];
  }, []);

  const suggestions = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return [];

    return searchIndex
      .filter((item) => item.label.toLowerCase().includes(value))
      .slice(0, 8);
  }, [query, searchIndex]);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];
  const normalizedPathname =
    pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const isStandaloneServicePage = homeServicePages.some(
    (service) => normalizedPathname === `/services/${service.slug}`
  );

  return (
    <>
      <div className="fixed left-0 top-0 z-[80] flex w-full justify-center px-4 pt-4">
        <header
          className={`w-full max-w-7xl rounded-xl border transition ${
            scrolled
              ? "border-[#546a2f]/15 bg-white/95 shadow-xl shadow-[#546a2f]/10 backdrop-blur"
              : "border-white/20 bg-white/80 backdrop-blur"
          }`}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#546a2f] text-sm font-bold text-white ring-2 ring-[#c73549]/40">
                {siteConfig.shortName}
              </span>
              <span>
                <span className="block text-sm font-bold text-[#546a2f] md:text-base">
                  {siteConfig.appName}
                </span>
                <span className="block text-xs text-[#606451]">
                  Nets, grills and spikes
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-5 lg:flex">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition ${
                    pathname === item.href
                      ? "text-[#c73549]"
                      : "text-[#343827] hover:text-[#c73549]"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <DropdownClient />
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6a7d79]"
                />
                <input
                  ref={inputRef}
                  value={query}
                  onBlur={() => setTimeout(() => setFocused(false), 120)}
                  onChange={(event) => setQuery(event.target.value)}
                  onFocus={() => setFocused(true)}
                  placeholder="Search area or service"
                  className="h-10 w-64 rounded-lg border border-[#dfe5d2] bg-white pl-9 pr-3 text-sm outline-none transition focus:border-[#6d8c35] focus:ring-2 focus:ring-[#6d8c35]/20"
                />
                {focused && suggestions.length > 0 && (
                  <div className="absolute right-0 top-12 z-[90] max-h-80 w-80 overflow-y-auto rounded-xl border border-[#dfe5d2] bg-white p-2 shadow-2xl">
                    {suggestions.map((item) => (
                      <Link
                        key={item.url}
                        href={item.url}
                        className="block rounded-lg px-3 py-2 text-sm text-[#343827] hover:bg-[#eef2df]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={toggleDark}
                aria-label="Toggle color mode"
                className="grid h-10 w-10 place-items-center rounded-lg border border-[#dfe5d2] text-[#546a2f] transition hover:border-[#c73549] hover:text-[#c73549]"
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {isStandaloneServicePage ? (
                <Link
                  href="/contact"
                  className="rounded-lg bg-[#c73549] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#c73549]/20 transition hover:bg-[#9f2537]"
                >
                  Contact
                </Link>
              ) : (
                <a
                  href={whatsappLink(
                    `Hi, I need a quote from ${siteConfig.appName}.`
                  )}
                  className="rounded-lg bg-[#c73549] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#c73549]/20 transition hover:bg-[#9f2537]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquiry
                </a>
              )}
            </div>

            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-lg border border-[#dfe5d2] text-[#546a2f] lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </header>
      </div>

      <div className="h-24" />
      <MenuClient open={open} onClose={() => setOpen(false)} />
    </>
  );
}

export default memo(Navbar);
