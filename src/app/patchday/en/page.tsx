import type { Metadata, Viewport } from "next";

import { type PatchdayCopy, PatchdayLp } from "@/components/patchday/lp";
import { appStoreLink } from "@/lib/app-store";

/**
 * Patchday の英語の紹介ページ。文言は App Store の英語の説明文（Patchday リポジトリの docs/app-store/listing.md の English）に合わせる。
 * 骨組みは components/patchday/lp.tsx。機能を変えたら日本語のページと一緒に直す。
 */
const APP_STORE_BASE = "https://apps.apple.com/us/app/id6831397385";

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  title: "Patchday — Vulnerability deadlines, in your team's hands",
  description:
    "See CISA KEV, JVN and NVD vulnerabilities on a deadline calendar. Watch only the products you care about, and record what your CSIRT announced and discussed.",
  alternates: { languages: { ja: "https://www.touyou.dev/patchday", en: "https://www.touyou.dev/patchday/en" } },
  openGraph: {
    title: "Patchday",
    description: "Vulnerability deadlines, in your team's hands.",
    url: "https://www.touyou.dev/patchday/en",
    siteName: "touyou.dev",
    locale: "en_US",
    type: "website",
    images: [{ url: "https://www.touyou.dev/og/patchday.png", width: 1200, height: 630, alt: "Patchday" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Patchday",
    description: "Vulnerability deadlines, in your team's hands.",
    images: ["https://www.touyou.dev/og/patchday.png"],
  },
};

const copy: PatchdayCopy = {
  lang: "en",
  home: "/patchday/en",
  iconAlt: "Patchday icon",
  appStore: appStoreLink(APP_STORE_BASE, "lp-patchday-en"),
  macAppStore: appStoreLink(APP_STORE_BASE, "lp-patchday-en-mac", { platform: "mac" }),
  nav: { links: [{ href: "/patchday", label: "日本語", lang: "ja" }], get: "Get" },
  buttons: { appStore: "Download on the App Store", macAppStore: "Mac App Store" },
  hero: {
    title: ["Vulnerability deadlines,", "in your team’s hands."],
    body: "A calendar that puts each vulnerability on the day it has to be fixed. Keep only the products you use, and record what your team announced and discussed.",
    note: "Free. For iPhone, iPad and Mac (iOS 27, iPadOS 27, macOS 27 or later)",
    mac: { src: "/patchday/mac-calendar-en.jpg", alt: "Patchday on Mac, with product names on the days their fixes are due in November" },
    phone: { src: "/patchday/screens/en-01-calendar.webp", alt: "The Patchday calendar on iPhone" },
  },
  deadlines: {
    title: ["What to fix,", "and by when."],
    body: "Each source gets its own deadline rule, and everything lands on one calendar.",
    exploited: {
      title: "Known to be exploited",
      body: "Entries in CISA KEV use the due date CISA publishes.",
      row: { label: "Exploited", cve: "CVE-2026-88779", date: "Oct 7", overdue: true, title: "Citrix NetScaler", vendor: "Added to KEV Oct 4" },
    },
    published: {
      title: "Newly published",
      body: "Entries from the NVD and Japan’s JVN count days from publication, by severity.",
      severity: { critical: "Critical", high: "High", medium: "Medium", low: "Low" },
      days: (days) => `${days} days`,
    },
    releases: {
      title: "Updates on the way",
      body: "Planned releases appear on the same calendar, marked separately from deadlines.",
      items: ["Node.js security releases", "Microsoft Patch Tuesday", "Oracle Critical Patch Updates"],
    },
    note: "Match the number of days to your own policy in Settings › Deadline Rules.",
  },
  watch: {
    title: ["Keep only", "the products you use."],
    body: "Watch a product or vendor and only those show up. Mute what doesn’t apply, right from a vulnerability’s detail.",
    productsLabel: "Followed in the NVD, on top of KEV and JVN (a selection)",
    products: ["Chrome", "Firefox", "Acrobat Reader", "Java", "iOS", "macOS", "Xcode", "Node.js", "Git", "curl", "OpenSSL"],
    groupTitle: "155 vulnerabilities, one row",
    groupBody: "Products that publish dozens a day are grouped by product and day.",
    row: { label: "Critical", cve: "CVE-2026-120931 +154", date: "Tue, Nov 10", title: "Google Chrome: 155 vulnerabilities", vendor: "Google · Chrome" },
    phone: { src: "/patchday/screens/en-04-new.webp", alt: "The list of new vulnerabilities in Patchday" },
  },
  progress: {
    title: ["Who knows,", "and what was decided."],
    body: "Pick a status for each vulnerability and add dated notes. Your records sync through iCloud across iPhone, iPad and Mac.",
    steps: ["Not Started", "Announced", "Discussed", "Done"],
    outside: "Not Applicable",
    phone: { src: "/patchday/screens/en-03-detail.webp", alt: "A vulnerability in Patchday, marked Announced, with a dated note" },
  },
  learn: {
    title: ["Learn to read", "the severity."],
    body: "The Learn tab has five lessons on reading advisories. Change the conditions of an attack and watch the severity move. Available on iPhone and iPad for now.",
    demo: {
      label: "Change the conditions to see the severity move",
      metrics: {
        vector: {
          name: "Where can it be attacked from?",
          options: [
            { value: "network", label: "The network" },
            { value: "local", label: "Only locally" },
          ],
        },
        privileges: {
          name: "Admin rights",
          options: [
            { value: "none", label: "Not needed" },
            { value: "high", label: "Needed" },
          ],
        },
        interaction: {
          name: "A user’s action",
          options: [
            { value: "none", label: "Not needed" },
            { value: "required", label: "Needed" },
          ],
        },
      },
      score: "CVSS score",
      severity: { critical: "Critical", high: "High", medium: "Medium", low: "Low" },
      deadline: "Deadline",
      days: "{n} days",
      note: "A sample made for this page. Uses the CVSS v3.1 formula with the impact set to its highest.",
    },
  },
  anywhere: {
    title: ["At your desk,", "or away from it."],
    wide: { title: "Details beside the calendar", body: "On Mac, on iPad in landscape and on an unfolded iPhone Duo, the selected vulnerability opens on the right." },
    tiles: [
      {
        title: "Ask Siri about this week",
        body: "Siri answers with the deadlines coming up. Home Screen and Lock Screen widgets show this week’s count and the next deadline.",
        visual: <p className="self-end rounded-[22px] rounded-br-md bg-[#127C91] px-5 py-3 text-[16px] font-semibold text-white">What’s due this week in Patchday</p>,
      },
      {
        title: "Record from Shortcuts",
        body: "Build your own routine for the work around a deadline.",
        visual: (
          <ul className="flex flex-wrap gap-2">
            {["Record progress", "Add a note", "Watch or mute"].map((action) => (
              <li key={action} className="rounded-full bg-white px-3.5 py-1.5 text-[15px] font-medium">
                {action}
              </li>
            ))}
          </ul>
        ),
      },
    ],
  },
  privacy: {
    title: ["No server.", "No account."],
    body: "Your device fetches from the sources directly. Your records are never sent to the developer.",
    flow: {
      sourcesLabel: "Sources",
      sources: ["CISA", "JVN", "NVD", "Node.js"],
      device: "Your device",
      deviceBody: "Works out the deadlines",
      cloud: "Your iCloud",
      cloudBody: "Syncs only progress and notes",
    },
    sources:
      "Sources: CISA Known Exploited Vulnerabilities Catalog / JVN and JVN iPedia (IPA, JPCERT/CC) / NIST National Vulnerability Database / Node.js Security Releases. This product uses data from the NVD API but is not endorsed or certified by the NVD. Patchday is an independent app and is not affiliated with CISA, IPA, JPCERT/CC, NIST or the OpenJS Foundation.",
  },
  faq: {
    title: ["Before you roll it out."],
    items: [
      { q: "Does it cost anything?", a: "No. Every feature is free. If you like it, you can support development from inside the app. Supporting doesn’t change what the app can do." },
      {
        q: "Can I use our own policy instead of CISA’s due dates?",
        a: "Yes. Switch it in Settings › Deadline Rules, and KEV entries count as Critical, since they are known to be exploited.",
      },
      {
        q: "Does my progress sync to my other devices?",
        a: "Progress and notes sync through iCloud across the iPhone, iPad and Mac signed in to the same Apple Account. Watch and mute settings stay on each device.",
      },
      { q: "Is it only for Japanese teams?", a: "No. CISA KEV and the NVD are global, and the app is available in English. JVN adds the advisories published in Japan." },
    ],
  },
  maker: "Patchday is made by one person in Japan. If your team uses different deadline rules, or there is a product you want followed, please let me know.",
  closing: { title: ["Meet the next deadline,", "calmly."], note: "Free. iOS 27, iPadOS 27, macOS 27 or later" },
  footer: {
    links: [
      { href: "/patchday/support", label: "Support" },
      { href: "/patchday/privacy", label: "Privacy Policy" },
      { href: "/press", label: "Press kit" },
      { href: "/", label: "touyou.dev" },
    ],
    notes: [
      "Screens are examples. The vulnerabilities shown change as the sources update. The support and privacy pages are in Japanese.",
      "Apple, iPhone, iPad, Mac, Siri, iCloud and App Store are trademarks of Apple Inc.",
      "© 2026 touyou",
    ],
  },
};

export default function PatchdayEnglishPage() {
  return <PatchdayLp copy={copy} />;
}
