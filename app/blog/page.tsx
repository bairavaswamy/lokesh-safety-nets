import Image from "next/image";
import Link from "next/link";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import { services, siteConfig } from "@/app/data/site";

const guides = services.map((service) => ({
  href: `/services/${service.slug}`,
  title: `${service.title}: What to Check Before Installation`,
  category: service.shortTitle,
  image: service.image,
  description: service.summary,
}));

export default function BlogPage() {
  const featured = guides[0];

  return (
    <div className="min-h-screen bg-[#f6f7f2] text-[#20221c]">
      <Navbar />

      <main>
        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#6d8c35]">
              Safety guides
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight text-[#20221c] md:text-6xl">
              Practical notes before booking installation
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#606451]">
              Short guides for choosing nets, grills, sports enclosures, and
              bird spike placements for homes and apartments.
            </p>
          </div>
        </section>

        <section className="px-6 py-12">
          <Link
            href={featured.href}
            className="mx-auto grid max-w-7xl overflow-hidden rounded-lg border border-[#dfe5d2] bg-white shadow-sm transition hover:shadow-xl md:grid-cols-2"
          >
            <div className="relative min-h-[320px]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-8">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#c73549]">
                Featured
              </p>
              <h2 className="mt-4 text-3xl font-bold text-[#20221c]">
                {featured.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#606451]">
                {featured.description}
              </p>
              <span className="mt-6 text-sm font-semibold text-[#6d8c35]">
                Read guide
              </span>
            </div>
          </Link>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="overflow-hidden rounded-lg border border-[#dfe5d2] bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={guide.image}
                    alt={guide.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8c35]">
                    {guide.category}
                  </p>
                  <h3 className="mt-3 text-lg font-bold text-[#20221c]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#606451]">
                    {guide.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[#20221c] px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-bold">{siteConfig.appName}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/70">
            Choose a service guide, then select a location for local quote
            details.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
