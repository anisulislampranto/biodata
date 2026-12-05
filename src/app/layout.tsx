import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { biodata } from "@/data/biodata";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

const { name } = biodata.identity;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.title,
  authors: [{ name: name.en }],
  alternates: { canonical: "/" },
  robots: siteConfig.allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    type: "profile",
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.title,
    locale: "en_GB",
    alternateLocale: ["bn_BD"],
    images: [{ url: siteConfig.ogImagePath, width: 1200, height: 630, alt: siteConfig.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImagePath],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#f4efe5",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
