"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig, whatsappLink } from "@/app/data/site";
import { ChevronLeft, ChevronRight, MessageCircle, Phone } from "lucide-react";

const heroSlides = [
  {
    title: "Balcony Nets",
    text: "Clean balcony safety without blocking air.",
    image: "/generated/hero-balcony-safety-net.webp",
    alt: "Balcony safety net fitted across a bright apartment balcony",
    position: "center center",
    prompt: "Hi, I need balcony safety net details.",
  },
  {
    title: "Terrace Safety Nets",
    text: "Open terrace edges covered with neat netting.",
    image: "/generated/hero-terrace-safety-net.webp",
    alt: "Terrace safety net fitted around an open balcony edge",
    position: "center center",
    prompt: "Hi, I need terrace safety net details.",
  },
  {
    title: "Invisible Grills",
    text: "Slim safety wires that keep the view open.",
    image: "/generated/hero-invisible-grill.webp",
    alt: "Invisible grill cables across a modern balcony view",
    position: "center center",
    prompt: "Hi, I need invisible grill details.",
  },
  {
    title: "Sports Nets",
    text: "Ball-stop netting for terrace play areas.",
    image: "/generated/hero-sports-net.webp",
    alt: "Sports net fitted around a rooftop cricket practice area",
    position: "center center",
    prompt: "Hi, I need sports net details.",
  },
  {
    title: "Bird Spike Rows",
    text: "Neat spike lines for ledges and AC shades.",
    image: "/generated/hero-bird-spikes.webp",
    alt: "Bird spike row installed neatly along a balcony ledge",
    position: "center center",
    prompt: "Hi, I need bird spike details.",
  },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = heroSlides[activeIndex];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, []);

  const moveSlide = (direction: number) => {
    setActiveIndex(
      (current) => (current + direction + heroSlides.length) % heroSlides.length
    );
  };

  return (
    <section className="relative min-h-[520px] overflow-hidden bg-[#20221c] text-white md:min-h-[600px]">
      {heroSlides.map((slide, index) => (
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          fill
          priority={index === 0}
          sizes="100vw"
          style={{ objectPosition: slide.position }}
          className={`object-cover transition-opacity duration-700 ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,25,20,0.78)_0%,rgba(23,25,20,0.48)_40%,rgba(23,25,20,0.76)_100%)] md:bg-[linear-gradient(90deg,rgba(23,25,20,0.95)_0%,rgba(23,25,20,0.76)_40%,rgba(23,25,20,0.2)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#f6f7f2] to-transparent" />

      <button
        type="button"
        aria-label="Previous hero slide"
        onClick={() => moveSlide(-1)}
        className="absolute left-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/16 bg-[#20221c]/42 text-white backdrop-blur transition hover:bg-[#20221c]/62 md:left-6 md:h-12 md:w-12"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        aria-label="Next hero slide"
        onClick={() => moveSlide(1)}
        className="absolute right-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/16 bg-[#20221c]/42 text-white backdrop-blur transition hover:bg-[#20221c]/62 md:right-6 md:h-12 md:w-12"
      >
        <ChevronRight size={22} />
      </button>

      <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col items-center justify-center px-8 py-12 text-center md:min-h-[600px] md:items-start md:px-20 md:py-16 md:text-left lg:px-24">
        <p className="text-sm font-black uppercase tracking-[0.14em] text-[#e4f06a]">
          {siteConfig.appName}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
          {activeSlide.title}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-7 text-white/78 md:text-xl md:leading-8">
          {activeSlide.text}
        </p>
        <p className="mt-3 max-w-xl text-sm font-bold leading-6 text-white/72">
          Bangalore and Mysuru homes. Send photos first, then book a site
          check.
        </p>

        <div className="mt-7 flex w-full flex-col items-center gap-3 md:w-auto md:flex-row md:items-start">
          <a
            href={whatsappLink(activeSlide.prompt)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 w-full max-w-[330px] items-center justify-center gap-2 rounded-md bg-[#c73549] px-6 py-4 text-base font-black text-white shadow-[0_16px_34px_rgba(0,0,0,0.24)] transition hover:bg-[#9f2537] md:min-h-0 md:w-auto md:px-5 md:py-3 md:text-sm"
          >
            <MessageCircle size={18} />
            WhatsApp Now
          </a>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex min-h-12 w-full max-w-[330px] items-center justify-center gap-2 rounded-md border border-white/24 bg-black/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/10 md:min-h-0 md:w-auto"
          >
            <Phone size={18} />
            Call {siteConfig.phone}
          </a>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 md:justify-start">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Show ${slide.title}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === activeIndex
                  ? "w-9 bg-[#e4f06a]"
                  : "w-2.5 bg-white/45 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
