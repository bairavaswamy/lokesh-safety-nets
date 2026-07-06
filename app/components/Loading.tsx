import { siteConfig } from "@/app/data/site";

export default function Loading() {
  return (
    <div className="grid min-h-[70vh] place-items-center bg-[#f4f8fb] px-6">
      <div className="rounded-lg border border-[#d7e8ee] bg-white p-8 text-center shadow-sm">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#d7e8ee] border-t-[#0ba7b6]" />
        <p className="mt-5 text-sm font-semibold text-[#073b63]">
          Loading {siteConfig.appName}
        </p>
      </div>
    </div>
  );
}
