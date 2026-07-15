"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";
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
  const touchStart = useRef<{ x: number; y: number } | null>(null);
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

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.changedTouches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (!touchStart.current) {
      return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) {
      return;
    }

    moveSlide(deltaX < 0 ? 1 : -1);
  };

  return (
    <section
      className="relative min-h-[620px] touch-pan-y overflow-hidden bg-[#073b63] text-white md:min-h-[720px]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {heroSlides.map((slide, index) => (
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          fill
          priority={index === 0}
          sizes="100vw"
          style={{ objectPosition: slide.position }}
          className={`object-cover brightness-[1.08] saturate-[1.08] transition-opacity duration-700 ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,37,64,0.72)_0%,rgba(7,59,99,0.42)_46%,rgba(5,37,64,0.76)_100%)] md:bg-[linear-gradient(90deg,rgba(5,37,64,0.84)_0%,rgba(7,59,99,0.62)_38%,rgba(7,59,99,0.22)_68%,rgba(7,59,99,0.06)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(11,167,182,0.13),transparent_60%)] md:bg-[radial-gradient(circle_at_28%_52%,rgba(11,167,182,0.18),transparent_44%)]" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06121f] to-transparent" />

      <button
        type="button"
        aria-label="Previous hero slide"
        onClick={() => moveSlide(-1)}
        className="absolute -left-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/16 bg-[#073b63]/42 text-white backdrop-blur transition hover:bg-[#073b63]/62 md:left-6 md:grid md:h-12 md:w-12"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        aria-label="Next hero slide"
        onClick={() => moveSlide(1)}
        className="absolute -right-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/16 bg-[#073b63]/42 text-white backdrop-blur transition hover:bg-[#073b63]/62 md:right-6 md:grid md:h-12 md:w-12"
      >
        <ChevronRight size={22} />
      </button>

      <div className="relative mx-auto flex min-h-[620px] max-w-7xl flex-col items-center justify-center px-8 py-16 text-center md:min-h-[720px] md:items-start md:px-20 md:py-20 md:text-left lg:px-24">
        <p className="text-sm font-black uppercase tracking-[0.14em] text-[#8ce8f1] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
          {siteConfig.appName}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-white drop-shadow-[0_5px_24px_rgba(0,0,0,0.72)] md:text-6xl">
          {activeSlide.title}
        </h1>
        <p className="mt-5 max-w-xl text-lg font-semibold leading-7 text-white/92 drop-shadow-[0_3px_16px_rgba(0,0,0,0.68)] md:text-xl md:leading-8">
          {activeSlide.text}
        </p>
        <div className="mt-6 flex w-full flex-col items-center gap-2.5 md:w-auto md:flex-row md:items-start">
          <a
            href={whatsappLink(activeSlide.prompt)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full max-w-[290px] items-center justify-center gap-2 rounded-md bg-[#ff7a00] px-4 py-2.5 text-sm font-black text-white shadow-[0_14px_30px_rgba(0,0,0,0.32)] ring-1 ring-white/20 transition hover:bg-[#d95f00] md:w-auto"
          >
            <MessageCircle size={17} />
            WhatsApp Now
          </a>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex min-h-11 w-full max-w-[290px] items-center justify-center gap-2 rounded-md border border-[#8ce8f1]/55 bg-[#073b63]/54 px-4 py-2.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(0,0,0,0.24)] backdrop-blur transition hover:bg-[#0b8fa4]/55 md:w-auto"
          >
            <Phone size={17} />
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
                  ? "w-9 bg-[#ff7a00]"
                  : "w-2.5 bg-[#8ce8f1]/55 hover:bg-[#8ce8f1]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
