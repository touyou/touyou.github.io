import type { Metadata, Viewport } from "next";

import { COPY } from "@/components/intento/copy";
import { IntentoLanding } from "@/components/intento/Landing";

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  title: "Intento — A todo list you don't have to open",
  description:
    "Add, complete and snooze todos just by asking Siri. The same actions work from widgets, Control Center, the Lock Screen, Apple Watch and Spotlight.",
  alternates: { languages: { ja: "https://www.touyou.dev/intento", en: "https://www.touyou.dev/intento/en" } },
  openGraph: {
    title: "Intento",
    description: "A todo list you don't have to open.",
    url: "https://www.touyou.dev/intento/en",
    siteName: "touyou.dev",
    locale: "en_US",
    type: "website",
    images: [{ url: "https://www.touyou.dev/og/intento.png", width: 1200, height: 630, alt: "Intento" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Intento",
    description: "A todo list you don't have to open.",
    images: ["https://www.touyou.dev/og/intento.png"],
  },
};

export default function IntentoEnglishPage() {
  return <IntentoLanding c={COPY.en} />;
}
