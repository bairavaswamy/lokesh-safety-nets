import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import FloatingButtons from "@/app/components/FloatingButtons";
import {
  absoluteUrl,
  services,
  siteConfig,
} from "@/app/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.appName,
  title: {
    default: `${siteConfig.appName} | Safety Nets and Invisible Grills`,
    template: `%s | ${siteConfig.appName}`,
  },
  description:
    "Balcony safety nets, pigeon safety nets, invisible grills, sports nets, and bird spikes installation across Bangalore, Mysuru, and Mangalore service locations.",
  keywords: [
    siteConfig.appName,
    ...services.map((service) => service.title),
    "Bangalore safety nets",
    "Mysuru safety nets",
    "Mangalore safety nets",
    "balcony safety net installation",
    "bird spikes installation",
  ],
  authors: [{ name: siteConfig.appName }],
  creator: siteConfig.appName,
  publisher: siteConfig.appName,
  icons: {
    icon: [{ url: siteConfig.logoIcon, type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png" }],
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: siteConfig.appName,
    description:
      "Clean, professional installation for balcony nets, pigeon nets, invisible grills, sports nets, and bird spikes.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.appName,
    images: [
      {
        url: absoluteUrl(siteConfig.image),
        width: 1200,
        height: 630,
        alt: `${siteConfig.appName} installation work`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.appName,
    description:
      "Safety net and invisible grill installation across Bangalore, Mysuru, and Mangalore service areas.",
    images: [absoluteUrl(siteConfig.image)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#073b63",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className={`${inter.className} bg-[#f4f8fb] text-[#073b63] antialiased`}>
        {children}
        <FloatingButtons />
      </body>
    </html>
  );
}
