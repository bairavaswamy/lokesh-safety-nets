"use client";

import { FormEvent, useState } from "react";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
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
    <div className="min-h-screen bg-[#f6f7f2] text-[#20221c]">
      <Navbar />

      <main>
        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#6d8c35]">
              Contact
            </p>
            <h1 className="mt-4 text-4xl font-bold text-[#20221c] md:text-6xl">
              Request an inspection
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#606451]">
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
                className="rounded-lg border border-[#dfe5d2] bg-white p-5"
              >
                <Icon className="mb-3 text-[#c73549]" size={22} />
                <h2 className="font-bold text-[#20221c]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#606451]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-[#dfe5d2] bg-white p-6 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-[#20221c]">
                Send a message
              </h2>
              <div className="mt-6 grid gap-4">
                <input
                  required
                  placeholder="Your name"
                  className="rounded-lg border border-[#dfe5d2] px-4 py-3 outline-none focus:border-[#6d8c35] focus:ring-2 focus:ring-[#6d8c35]/15"
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  className="rounded-lg border border-[#dfe5d2] px-4 py-3 outline-none focus:border-[#6d8c35] focus:ring-2 focus:ring-[#6d8c35]/15"
                />
                <input
                  required
                  placeholder="Phone number"
                  className="rounded-lg border border-[#dfe5d2] px-4 py-3 outline-none focus:border-[#6d8c35] focus:ring-2 focus:ring-[#6d8c35]/15"
                />
                <textarea
                  rows={5}
                  placeholder="Service, location, and site details"
                  className="rounded-lg border border-[#dfe5d2] px-4 py-3 outline-none focus:border-[#6d8c35] focus:ring-2 focus:ring-[#6d8c35]/15"
                />
                <button
                  disabled={loading}
                  className="rounded-lg bg-[#546a2f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3f5223] disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>

            <div className="grid gap-4">
              {bangaloreGmbPoints.map((point) => (
                <article
                  key={point.id}
                  className="overflow-hidden rounded-lg border border-[#dfe5d2] bg-white"
                >
                  <div className="p-5">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-[#6d8c35]">
                      Bengaluru service point
                    </p>
                    <h2 className="mt-2 text-xl font-black text-[#20221c]">
                      {point.shortName}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#606451]">
                      {point.address}
                    </p>
                    <a
                      href={point.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-black text-[#c73549]"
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

        <section className="bg-[#20221c] px-6 py-14 text-center text-white">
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
            className="mt-6 inline-block rounded-lg bg-[#c73549] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9f2537]"
          >
            Contact on WhatsApp
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
