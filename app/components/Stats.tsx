export default function Stats() {
  const stats = [
    {
      title: "Measured work",
      text: "Every fitting starts with the actual opening, surface, and access.",
    },
    {
      title: "Clear options",
      text: "Netting, grills, spikes, and sports layouts are suggested only when they fit the site.",
    },
    {
      title: "Simple follow-up",
      text: "Photos and pincode help the team reply before a measurement visit.",
    },
  ];

  return (
    <section className="bg-[#e8f6f8] px-6 py-14">
      <div className="mx-auto grid max-w-7xl gap-5 text-center md:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-lg border border-[#cce2e9] bg-white p-8"
          >
            <p className="text-xl font-black text-[#073b63]">
              {item.title}
            </p>
            <p className="mt-3 text-sm leading-6 text-[#526b78]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
