import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { GeistSerif } from "geist/font/serif";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Figlet from "@/components/Figlet";
import { Providers } from "@/components/Providers";
import { appName, siteUrl } from "@/lib/shared";
import "./global.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a09" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: appName,
    template: `%s | ${appName}`,
  },
  description:
    "A Python Library for Calculating and Humanizing file sizes, times, frequencies & data transfer rates.",
  applicationName: appName,
  keywords: [
    "Sizelib",
    "sizelib.saptarshiroy.com",
    "https://sizelib.saptarshiroy.com",
    "Python Library",
    "File Size",
    "Time",
    "Frequency",
    "Hertz",
    "Data Transfer Rate",
    "Humanize",
    "Bytes Utility",
    "Python",
    "PyPI",
    "Python Package",
    "Python Package Index",
    "Saptarshi Roy",
    "saptarshiroy39",
    "hirishi",
    "hirishi.in",
    "https://hirishi.in",
  ],
  robots: "index, follow",
  creator: "Saptarshi Roy",
  authors: [{ name: "Saptarshi Roy", url: "https://hirishi.in" }],
  openGraph: {
    title: appName,
    description:
      "A Python Library for Calculating and Humanizing file sizes, times, frequencies & data transfer rates.",
    url: siteUrl,
    siteName: appName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: appName,
    description:
      "A Python Library for Calculating and Humanizing file sizes, times, frequencies & data transfer rates.",
    site: "@saptarshiroy39",
    creator: "@saptarshiroy39",
  },
  icons: {
    icon: "/Sizelib.svg",
    shortcut: "/Sizelib.svg",
    apple: "/Sizelib.svg",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistSerif.variable} ${GeistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col font-sans">
        <Providers>
          <Figlet />
          {children}
        </Providers>
      </body>
    </html>
  );
}
