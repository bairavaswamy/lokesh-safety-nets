import { locations, siteConfig } from "@/app/data/site";

const reviews = [
  {
    name: "Ravi Kumar",
    location: locations[0].name,
    text: "The balcony net fitting was clean, quick, and secure.",
  },
  {
    name: "Sneha Rao",
    location: locations[14].name,
    text: "The team measured carefully and finished the installation neatly.",
  },
  {
    name: "Arjun M",
    location: locations[30].name,
    text: "Good material quality and clear communication before the visit.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#20221c] px-6 py-14 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#e4f06a]">
          Customer notes
        </p>
        <h2 className="mt-3 text-3xl font-bold">{siteConfig.appName}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={`${review.name}-${review.location}`}
              className="rounded-lg border border-white/10 bg-white/5 p-5"
            >
              <p className="text-sm leading-6 text-white/75">
                &quot;{review.text}&quot;
              </p>
              <p className="mt-4 text-sm font-semibold">{review.name}</p>
              <p className="text-xs text-white/50">{review.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
