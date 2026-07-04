import { siteConfig } from "@/app/data/site";

export default function Loading() {
  return (
    <div className="grid min-h-[70vh] place-items-center bg-[#f6f7f2] px-6">
      <div className="rounded-lg border border-[#dfe5d2] bg-white p-8 text-center shadow-sm">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#dfe5d2] border-t-[#6d8c35]" />
        <p className="mt-5 text-sm font-semibold text-[#20221c]">
          Loading {siteConfig.appName}
        </p>
      </div>
    </div>
  );
}
