"use client";

import { FormEvent, useState } from "react";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import SocialLinks from "@/app/components/SocialLinks";
import { bangaloreGmbPoints } from "@/app/data/gmb-points";
import { siteConfig, whatsappLink } from "@/app/data/site";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => setLoading(false), 900);
  };

  const contactCards = [
    { icon: Phone, title: "Main phone", text: siteConfig.phone },
    { icon: Phone, title: "Second phone", text: siteConfig.secondaryPhone },
    { icon: Mail, title: "Email", text: siteConfig.email },
    {
      icon: MapPin,
      title: "Bengaluru points",
      text: bangaloreGmbPoints.map((point) => point.shortName).join(" and "),
    },
    { icon: Clock, title: "Hours", text: siteConfig.hours },
  ];

  return (
    <div className="min-h-screen bg-[#f4f8fb] text-[#073b63]">
      <Navbar />

      <main>
        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0ba7b6]">
              Contact
            </p>
            <h1 className="mt-4 text-4xl font-bold text-[#073b63] md:text-6xl">
              Request an inspection
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#526b78]">
              Share your location, service type, and site details. We will help
              with a clear quote for safety nets, invisible grills, sports nets,
              or bird spikes installation.
            </p>
          </div>
        </section>

        <section className="px-6 py-12">
          <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {contactCards.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-lg border border-[#d7e8ee] bg-white p-5"
              >
                <Icon className="mb-3 text-[#ff7a00]" size={22} />
                <h2 className="font-bold text-[#073b63]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#526b78]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 pb-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-lg border border-[#d7e8ee] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0ba7b6]">
                Social links
              </p>
              <p className="mt-2 text-sm font-bold text-[#073b63]">
                @{siteConfig.socialHandle}
              </p>
            </div>
            <SocialLinks
              showLabels
              className="flex flex-wrap gap-2"
              linkClassName="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#d7e8ee] px-4 text-sm font-bold text-[#0b8fa4] transition hover:border-[#ff7a00] hover:text-[#ff7a00]"
            />
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-[#d7e8ee] bg-white p-6 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-[#073b63]">
                Send a message
              </h2>
              <div className="mt-6 grid gap-4">
                <input
                  required
                  placeholder="Your name"
                  className="rounded-lg border border-[#d7e8ee] px-4 py-3 outline-none focus:border-[#0ba7b6] focus:ring-2 focus:ring-[#0ba7b6]/15"
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  className="rounded-lg border border-[#d7e8ee] px-4 py-3 outline-none focus:border-[#0ba7b6] focus:ring-2 focus:ring-[#0ba7b6]/15"
                />
                <input
                  required
                  placeholder="Phone number"
                  className="rounded-lg border border-[#d7e8ee] px-4 py-3 outline-none focus:border-[#0ba7b6] focus:ring-2 focus:ring-[#0ba7b6]/15"
                />
                <textarea
                  rows={5}
                  placeholder="Service, location, and site details"
                  className="rounded-lg border border-[#d7e8ee] px-4 py-3 outline-none focus:border-[#0ba7b6] focus:ring-2 focus:ring-[#0ba7b6]/15"
                />
                <button
                  disabled={loading}
                  className="rounded-lg bg-[#0b8fa4] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#087789] disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>

            <div className="grid gap-4">
              {bangaloreGmbPoints.map((point) => (
                <article
                  key={point.id}
                  className="overflow-hidden rounded-lg border border-[#d7e8ee] bg-white"
                >
                  <div className="p-5">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0ba7b6]">
                      Bengaluru service point
                    </p>
                    <h2 className="mt-2 text-xl font-black text-[#073b63]">
                      {point.shortName}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#526b78]">
                      {point.address}
                    </p>
                    <a
                      href={point.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-black text-[#ff7a00]"
                    >
                      Open map
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                  <iframe
                    title={`${point.shortName} map`}
                    loading="lazy"
                    src={point.mapEmbedUrl}
                    className="h-[220px] w-full border-0"
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#073b63] px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-bold">Prefer WhatsApp?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/70">
            Send the service name and location pincode for a quick quote.
          </p>
          <a
            href={whatsappLink(
              `Hi, I need installation details from ${siteConfig.appName}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-lg bg-[#ff7a00] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d95f00]"
          >
            Contact on WhatsApp
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
