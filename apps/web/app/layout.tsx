import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Geist } from "next/font/google";
import { Providers } from "@/components/providers/providers";
import { brandAssets, brandColors, brandMeta } from "@/lib/brand/assets";
import { siteLegal } from "@/lib/legal/site";
import { cn } from "@/lib/utils";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? siteLegal.siteUrl;

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: brandMeta.name,
  description: brandMeta.description,
  appleWebApp: {
    capable: true,
    title: brandMeta.name,
  },
  icons: {
    icon: [
      { url: brandAssets.faviconSvg, type: "image/svg+xml" },
      { url: brandAssets.appleTouchIcon, sizes: "180x180", type: "image/png" },
    ],
    apple: brandAssets.appleTouchIcon,
  },
  openGraph: {
    title: brandMeta.name,
    description: brandMeta.description,
    url: siteUrl,
    siteName: brandMeta.name,
    images: [{ url: brandAssets.ogImage, width: 1200, height: 630, alt: brandMeta.name }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: brandMeta.name,
    description: brandMeta.description,
    images: [brandAssets.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: brandColors.green,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={cn(geistSans.variable, geistMono.variable, "antialiased")}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
