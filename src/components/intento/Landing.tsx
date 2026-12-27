import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { AppNav, AppPage, DeviceFrame, Faq, MakerNote, Phrases, PillLink, SafeAreaColor } from "@/components/app-lp";
import { cn } from "@/lib/utils";

import type { IntentoCopy } from "./copy";
import { IntentoIcon } from "./IntentoIcon";
import { FocusDemo, OneList, Places, SayIt } from "./OneList";

const SUPPORT_URL = "/intento/support";
const PRIVACY_URL = "/intento/privacy";
const SKY = "bg-[#EAF1FC]";

function Section({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-20 sm:gap-14 sm:py-28">{children}</div>
    </section>
  );
}

function Title({ phrases, lang, children }: { phrases: string[]; lang: "ja" | "en"; children?: ReactNode }) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <h2 className="text-[clamp(30px,5vw,48px)] font-bold leading-[1.2] tracking-[-0.015em] [font-feature-settings:'palt']">
        {lang === "en" ? phrases.join(" ") : <Phrases phrases={phrases} />}
      </h2>
      {children && <p className="text-[clamp(16px,2vw,19px)] leading-[1.8] text-neutral-600">{children}</p>}
    </div>
  );
}

function Notice({ title, body, ago }: { title: string; body: string; ago: string }) {
  return (
    <li className="flex items-center gap-4 rounded-[24px] bg-white p-4 shadow-[0_16px_40px_-24px_rgba(20,40,90,0.5)]">
      <IntentoIcon className="h-11 w-11 shrink-0 shadow-none" alt="" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-baseline justify-between gap-3">
          <span className="truncate text-[16px] font-semibold">{title}</span>
          <span className="shrink-0 text-[13px] text-neutral-500">{ago}</span>
        </span>
        <span className="text-[15px] text-neutral-700">{body}</span>
      </span>
    </li>
  );
}

export function IntentoLanding({ c }: { c: IntentoCopy }) {
  const { lang } = c;
  return (
    <AppPage lang={lang}>
      <SafeAreaColor top="#ffffff" bottom="#F5F5F7" />
      <AppNav icon={<IntentoIcon className="h-6 w-6 shadow-none" alt="" />} name="Intento" home={lang === "en" ? "/intento/en" : "/intento"}>
        <Link href={c.nav.otherHref} lang={lang === "en" ? "ja" : "en"} hrefLang={lang === "en" ? "ja" : "en"} className="hover:text-neutral-900">
          {c.nav.other}
        </Link>
        <Link href={SUPPORT_URL} className="hidden hover:text-neutral-900 sm:inline">
          {c.nav.support}
        </Link>
        <Link href={PRIVACY_URL} className="hidden hover:text-neutral-900 sm:inline">
          {c.nav.privacy}
        </Link>
        <PillLink href={c.store} size="sm">
          {c.nav.get}
        </PillLink>
      </AppNav>

      <OneList c={c}>
        <main id="main" tabIndex={-1} className="flex flex-col outline-none">
          <section className={SKY}>
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 pb-20 pt-14 sm:pb-24 sm:pt-20 lg:gap-20">
              <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
                <div className="flex flex-col items-start gap-7">
                  <div className="flex items-center gap-3.5">
                    <IntentoIcon className="h-14 w-14" alt="" />
                    <p className="text-2xl font-bold">Intento</p>
                  </div>
                  <h1 className="text-[clamp(36px,6.6vw,68px)] font-bold leading-[1.15] tracking-[-0.025em] [font-feature-settings:'palt']">
                    {lang === "en" ? c.hero.title.join(" ") : <Phrases phrases={c.hero.title} />}
                  </h1>
                </div>
                <div className="flex flex-col items-start gap-6">
                  <p className="text-[clamp(16px,1.8vw,18px)] leading-[1.8] text-neutral-700">{c.hero.lead}</p>
                  <div className="flex flex-col items-start gap-3">
                    <PillLink href={c.store}>{c.getIt}</PillLink>
                    <p className="text-[14px] leading-[1.7] text-neutral-600">{c.note}</p>
                  </div>
                </div>
              </div>
              <SayIt />
            </div>
          </section>

          <Section>
            <Title phrases={c.places.title} lang={lang}>
              {c.places.body}
            </Title>
            <Places />
          </Section>

          <Section className={SKY}>
            <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Title phrases={c.due.title} lang={lang}>
                {c.due.body}
              </Title>
              <ul className="flex flex-col gap-3">
                <Notice title={c.todos.build.title} body={c.due.now} ago={c.due.ago[1]} />
                <Notice title={c.todos.build.title} body={c.due.tomorrow} ago={c.due.ago[0]} />
              </ul>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="lg:order-2">
                <Title phrases={c.focus.title} lang={lang}>
                  {c.focus.body}
                </Title>
              </div>
              <FocusDemo />
            </div>
          </Section>

          <Section>
            <Title phrases={c.voice.title} lang={lang}>
              {c.voice.body}
            </Title>
            <dl className="grid grid-cols-[minmax(0,1fr)] border-b border-black/10 md:grid-cols-2 md:gap-x-12">
              {c.voice.rows.map(([name, phrase]) => (
                <div key={name} className="grid grid-cols-[minmax(0,1fr)] gap-1 border-t border-black/10 py-5">
                  <dt className="text-[14px] text-neutral-600">{name}</dt>
                  <dd className="text-[18px] font-semibold leading-[1.5]">{phrase}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-8 pt-6">
              <Title phrases={c.shortcuts.title} lang={lang}>
                {c.shortcuts.body}
              </Title>
              <ul className="flex flex-wrap gap-2.5">
                {c.shortcuts.actions.map((name) => (
                  <li key={name} className="rounded-2xl bg-[#0066CC] px-4 py-3 text-[15px] font-medium text-white">
                    {name}
                  </li>
                ))}
                <li className="px-3 py-3 text-[15px] text-neutral-600">{c.shortcuts.more.replace("{n}", String(25 - c.shortcuts.actions.length))}</li>
              </ul>
            </div>
          </Section>

          <Section className={cn("overflow-hidden", SKY)}>
            <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <Title phrases={c.devices.title} lang={lang}>
                {c.devices.body}
              </Title>
              <div className="relative ml-auto w-[84%] pb-8 sm:w-[78%]">
                <DeviceFrame device="ipad">
                  <Image src={c.devices.ipad.src} alt={c.devices.ipad.alt} width={750} height={1000} />
                </DeviceFrame>
                <Image src={c.devices.iphone.src} alt={c.devices.iphone.alt} width={600} height={1224} className="absolute -bottom-2 -left-[18%] h-auto w-[42%] drop-shadow-[0_20px_30px_rgba(20,40,90,0.35)]" />
              </div>
            </div>
          </Section>

          <Section>
            <Title phrases={c.data.title} lang={lang} />
            <dl className="border-b border-black/10">
              {c.data.rows.map(([name, body]) => (
                <div key={name} className="grid grid-cols-[minmax(0,1fr)] gap-1 border-t border-black/10 py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8">
                  <dt className="text-[17px] font-bold">{name}</dt>
                  <dd className="text-[17px] leading-[1.8] text-neutral-700">{body}</dd>
                </div>
              ))}
            </dl>
            <Link href={PRIVACY_URL} className="self-start text-[15px] text-[#0066CC] hover:underline">
              {c.data.link} ›
            </Link>
          </Section>

          <Section className={SKY}>
            <Title phrases={c.faqTitle} lang={lang} />
            <Faq items={c.faq} moreHref={SUPPORT_URL} lang={lang} />
          </Section>

          <Section>
            <MakerNote contactHref={SUPPORT_URL} lang={lang}>
              {c.maker}
            </MakerNote>
          </Section>

          <section className={SKY}>
            <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-8 px-6 py-24">
              <IntentoIcon className="h-20 w-20" alt="" />
              <h2 className="text-[clamp(32px,6vw,56px)] font-bold leading-[1.2] tracking-[-0.02em] [font-feature-settings:'palt']">
                {lang === "en" ? c.final.join(" ") : <Phrases phrases={c.final} />}
              </h2>
              <div className="flex flex-col items-start gap-3">
                <PillLink href={c.store}>{c.getIt}</PillLink>
                <p className="text-[14px] leading-[1.7] text-neutral-600">{c.requires}</p>
              </div>
            </div>
          </section>
        </main>
      </OneList>

      <footer className="bg-[#F5F5F7]">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-8 text-xs leading-[1.8] text-neutral-600">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href={SUPPORT_URL} className="hover:text-neutral-900">
              {c.footer.support}
            </Link>
            <Link href={PRIVACY_URL} className="hover:text-neutral-900">
              {c.footer.privacy}
            </Link>
            <Link href="/press" className="hover:text-neutral-900">
              {c.footer.press}
            </Link>
            <Link href="/" className="hover:text-neutral-900">
              touyou.dev
            </Link>
          </div>
          <p>{c.footer.image}</p>
          <p>{c.footer.marks}</p>
          <p>© 2026 touyou</p>
        </div>
      </footer>
    </AppPage>
  );
}
