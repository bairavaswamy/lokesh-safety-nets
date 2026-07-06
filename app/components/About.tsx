import { siteConfig } from "@/app/data/site";

export default function About() {
  return (
    <section className="bg-white px-6 py-14">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0ba7b6]">
            About
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#073b63]">
            {siteConfig.appName}
          </h2>
          <p className="mt-4 text-sm leading-6 text-[#526b78]">
            Focused installation for safety nets, invisible grills, sports
            nets, and bird spikes across Bengaluru, Mysuru, and Mangalore
            service areas.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5">
            <p className="text-lg font-black text-[#073b63]">
              Focused catalogue
            </p>
            <p className="mt-2 text-sm leading-6 text-[#526b78]">
              The service list stays tight and easy to choose from.
            </p>
          </div>
          <div className="rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5">
            <p className="text-lg font-black text-[#073b63]">
              Area-aware advice
            </p>
            <p className="mt-2 text-sm leading-6 text-[#526b78]">
              Site condition, access, and surface decide the fitting.
            </p>
          </div>
          <div className="rounded-lg border border-[#d7e8ee] bg-[#f4f8fb] p-5">
            <p className="text-lg font-black text-[#073b63]">
              Photos first
            </p>
            <p className="mt-2 text-sm leading-6 text-[#526b78]">
              A clear photo helps the team suggest the right next step.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
