import Image from "next/image";
import Link from "next/link";
import { services } from "@/app/data/site";

export default function Projects() {
  return (
    <section className="bg-white px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold text-[#073b63]">Work Gallery</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group overflow-hidden rounded-lg border border-[#d7e8ee] bg-white"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-[#073b63]">{service.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
