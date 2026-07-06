import Image from "next/image";
import Link from "next/link";
import { services } from "@/app/data/site";

export default function Services() {
  return (
    <section className="bg-[#f4f8fb] px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0ba7b6]">
          Installation services
        </p>
        <h2 className="mt-3 text-3xl font-bold text-[#073b63]">
          Focused safety solutions
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="overflow-hidden rounded-lg border border-[#d7e8ee] bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-[#073b63]">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#526b78]">
                  {service.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
