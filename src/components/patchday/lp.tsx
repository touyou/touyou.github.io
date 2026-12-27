import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { AppNav, AppPage, Faq, type FaqItem, type Lang, MakerNote, SafeAreaColor } from "@/components/app-lp";
import { DataFlow } from "@/components/app-lp/DataFlow";
import { cn } from "@/lib/utils";

import { CvssDemo, type CvssDemoCopy } from "./CvssDemo";
import type { Severity } from "./cvss";
import { CalendarChip, DeadlineBars, StatusFlow, VulnerabilityCard, type VulnerabilityRow } from "./parts";
import { PatchdayIcon } from "./PatchdayIcon";

/**
 * Patchday の紹介ページ。日本語版と英語版は同じ骨組みで、文言と画像だけを copy で差し替える。
 * 色はアイコンの紺から青緑、期限の赤、リリース予定の青緑をアプリからそのまま使う。
 */

const HERO_BACKGROUND = "bg-[linear-gradient(150deg,#1F3B70_0%,#17496B_45%,#0E6B76_100%)]";
const LINK = "text-[#0F6B7E] underline-offset-4 hover:underline";

type Shot = { src: string; alt: string };

export type PatchdayCopy = {
  lang: Lang;
  home: string;
  iconAlt: string;
  appStore: string;
  macAppStore: string;
  nav: { links: { href: "/patchday" | "/patchday/en" | "/patchday/support" | "/patchday/privacy"; label: string; lang?: Lang }[]; get: string };
  buttons: { appStore: string; macAppStore: string };
  hero: { title: string[]; body: string; note: string; mac: Shot; phone: Shot };
  deadlines: {
    title: string[];
    body: string;
    exploited: { title: string; body: string; row: VulnerabilityRow };
    published: { title: string; body: string; severity: Record<Severity, string>; days: (days: number) => string };
    releases: { title: string; body: string; items: string[] };
    note: string;
  };
  watch: { title: string[]; body: string; productsLabel: string; products: string[]; groupTitle: string; groupBody: string; row: VulnerabilityRow; phone: Shot };
  progress: { title: string[]; body: string; steps: string[]; outside: string; phone: Shot };
  learn: { title: string[]; body: string; demo: CvssDemoCopy };
  anywhere: { title: string[]; wide: { title: string; body: string }; tiles: { title: string; body: string; visual: ReactNode }[] };
  privacy: { title: string[]; body: string; flow: Omit<Parameters<typeof DataFlow>[0], "colors">; sources: string };
  faq: { title: string[]; items: FaqItem[] };
  maker: string;
  closing: { title: string[]; note: string };
  footer: { links: { href: "/patchday/support" | "/patchday/privacy" | "/legal" | "/press" | "/"; label: string }[]; notes: string[] };
};

/** 日本語は文節ごとに、英語は単語ごとに折り返す */
function Lines({ lines, lang }: { lines: string[]; lang: Lang }) {
  if (lang === "en") return <>{lines.join(" ")}</>;
  return (
    <>
      {lines.map((line) => (
        <span key={line} className="inline-block">
          {line}
        </span>
      ))}
    </>
  );
}

function SectionTitle({ title, lang, children, align = "left", dark = false }: { title: string[]; lang: Lang; children?: ReactNode; align?: "left" | "center"; dark?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-3xl items-start")}>
      <h2 className="text-[clamp(30px,5vw,48px)] font-bold leading-[1.2] tracking-[-0.015em] [font-feature-settings:'palt'] [text-wrap:balance]">
        <Lines lines={title} lang={lang} />
      </h2>
      {children && <p className={cn("text-[clamp(16px,2vw,19px)] leading-[1.8]", dark ? "text-white/75" : "text-neutral-600")}>{children}</p>}
    </div>
  );
}

function Section({ children, className, inner }: { children: ReactNode; className?: string; inner?: string }) {
  return (
    <section className={className}>
      <div className={cn("mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-20 sm:py-28", inner)}>{children}</div>
    </section>
  );
}

/** 濃い地の上に置く 2 つの入手ボタン。塗りは iPhone 側だけにして主役を 1 つに保つ */
function StoreButtons({ copy, className }: { copy: PatchdayCopy; className?: string }) {
  const base = "flex min-h-12 items-center justify-center rounded-full px-6 text-[16px] font-semibold transition-colors";
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a href={copy.appStore} className={cn(base, "bg-white text-[#183160] hover:bg-[#E4F1F4]")}>
        {copy.buttons.appStore}
      </a>
      <a href={copy.macAppStore} className={cn(base, "border border-white/50 text-white hover:bg-white/10")}>
        {copy.buttons.macAppStore}
      </a>
    </div>
  );
}

/** 端末の枠を焼き込んだ画面写真 */
function Phone({ shot, className, priority = false }: { shot: Shot; className?: string; priority?: boolean }) {
  return <Image src={shot.src} alt={shot.alt} width={600} height={1224} priority={priority} className={cn("h-auto drop-shadow-[0_30px_40px_rgba(10,30,60,0.28)]", className)} />;
}

function MacWindow({ shot, priority = false, className }: { shot: Shot; priority?: boolean; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[14px] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] ring-1 ring-black/10", className)}>
      <Image src={shot.src} alt={shot.alt} width={1600} height={993} priority={priority} className="h-auto w-full" />
    </div>
  );
}

export function PatchdayLp({ copy }: { copy: PatchdayCopy }) {
  const { lang } = copy;
  return (
    <AppPage lang={lang}>
      <SafeAreaColor top="#ffffff" bottom="#F5F5F7" />
      <AppNav icon={<PatchdayIcon className="h-6 w-6 shadow-none" alt={copy.iconAlt} />} name="Patchday" home={copy.home}>
        {copy.nav.links.map((link) => (
          <Link key={link.href} href={link.href} lang={link.lang} hrefLang={link.lang} className={cn("hover:text-neutral-900", !link.lang && "hidden sm:inline")}>
            {link.label}
          </Link>
        ))}
        <a href={copy.appStore} className="rounded-full bg-[#127C91] px-3 py-1 text-[12px] font-semibold text-white transition-colors hover:bg-[#0F6B7E]">
          {copy.nav.get}
        </a>
      </AppNav>

      <main id="main" tabIndex={-1} className="flex flex-col outline-none">
        <section className={cn("overflow-hidden text-white", HERO_BACKGROUND)}>
          <div className="mx-auto grid w-full max-w-5xl grid-cols-[minmax(0,1fr)] gap-14 px-6 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:pt-24">
            <div className="flex flex-col items-start gap-8 lg:pb-28">
              <div className="flex items-center gap-3.5">
                <PatchdayIcon className="h-14 w-14 ring-1 ring-white/20" alt="" />
                <p className="text-2xl font-bold">Patchday</p>
              </div>
              <div className="flex flex-col gap-5">
                <h1 className={cn(lang === "en" ? "text-[clamp(34px,4.6vw,46px)]" : "text-[clamp(36px,5.6vw,58px)]", "font-bold leading-[1.18] tracking-[-0.02em] [font-feature-settings:'palt'] [text-wrap:balance]")}>
                  <Lines lines={copy.hero.title} lang={lang} />
                </h1>
                <p className="max-w-[34em] text-[clamp(17px,1.8vw,19px)] leading-[1.8] text-white/85">{copy.hero.body}</p>
              </div>
              <div className="flex flex-col gap-4">
                <StoreButtons copy={copy} />
                <p className="text-[14px] leading-[1.7] text-white/70">{copy.hero.note}</p>
              </div>
            </div>
            {/* 右の画面は右端と下端をはみ出させ、カレンダーの日付と製品名が読める大きさを保つ */}
            <div className="relative h-[430px] sm:h-[560px] lg:h-auto lg:min-h-[600px]">
              <MacWindow shot={copy.hero.mac} priority className="absolute left-[14%] top-0 w-[860px] sm:left-[22%] sm:w-[940px] lg:left-[16%]" />
              <Phone shot={copy.hero.phone} priority className="absolute left-0 top-[70px] w-[230px] sm:top-[90px] sm:w-[270px] lg:-left-6 lg:top-[110px]" />
            </div>
          </div>
        </section>

        <Section>
          <SectionTitle title={copy.deadlines.title} lang={lang}>
            {copy.deadlines.body}
          </SectionTitle>
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <div className="flex flex-col justify-between gap-10 rounded-[28px] bg-[#183160] p-6 text-white sm:p-9">
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-bold tracking-tight">{copy.deadlines.exploited.title}</h3>
                  <p className="text-[16px] leading-[1.8] text-white/75">{copy.deadlines.exploited.body}</p>
                </div>
                <VulnerabilityCard row={copy.deadlines.exploited.row} />
              </div>
              <div className="flex flex-col justify-between gap-10 rounded-[28px] bg-[#EEF4F6] p-6 sm:p-9">
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-bold tracking-tight">{copy.deadlines.published.title}</h3>
                  <p className="text-[16px] leading-[1.8] text-neutral-600">{copy.deadlines.published.body}</p>
                </div>
                <DeadlineBars labels={copy.deadlines.published.severity} days={copy.deadlines.published.days} />
              </div>
            </div>
            <div className="flex flex-col gap-6 rounded-[28px] bg-[#EEF4F6] p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <div className="flex max-w-[26em] flex-col gap-2">
                <h3 className="text-2xl font-bold tracking-tight">{copy.deadlines.releases.title}</h3>
                <p className="text-[16px] leading-[1.8] text-neutral-600">{copy.deadlines.releases.body}</p>
              </div>
              <ul className="flex shrink-0 flex-col gap-2.5">
                {copy.deadlines.releases.items.map((item) => (
                  <li key={item}>
                    <CalendarChip kind="release">{item}</CalendarChip>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-[15px] leading-[1.8] text-neutral-600">{copy.deadlines.note}</p>
        </Section>

        <Section className="overflow-hidden bg-[#E3EFF2]" inner="grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-10">
            <SectionTitle title={copy.watch.title} lang={lang}>
              {copy.watch.body}
            </SectionTitle>
            <div className="flex flex-col gap-3">
              <p className="text-[14px] text-neutral-600">{copy.watch.productsLabel}</p>
              <ul className="flex flex-wrap gap-2">
                {copy.watch.products.map((product) => (
                  <li key={product} className="rounded-full bg-white px-3.5 py-1.5 text-[15px] font-medium">
                    {product}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col items-center gap-8">
            <div className="relative flex w-full max-w-[420px] justify-center pb-2">
              <Phone shot={copy.watch.phone} className="w-[270px] sm:w-[300px]" />
              <VulnerabilityCard row={copy.watch.row} className="absolute inset-x-0 top-[31%] -rotate-1" />
            </div>
            <div className="flex max-w-[24em] flex-col gap-1.5 text-center">
              <h3 className="text-xl font-bold tracking-tight">{copy.watch.groupTitle}</h3>
              <p className="text-[15px] leading-[1.8] text-neutral-600">{copy.watch.groupBody}</p>
            </div>
          </div>
        </Section>

        <Section inner="grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="order-last flex justify-center lg:order-first">
            <Phone shot={copy.progress.phone} className="w-[270px] sm:w-[320px]" />
          </div>
          <div className="flex flex-col gap-10">
            <SectionTitle title={copy.progress.title} lang={lang}>
              {copy.progress.body}
            </SectionTitle>
            <StatusFlow steps={copy.progress.steps} current={1} outside={copy.progress.outside} />
          </div>
        </Section>

        <Section className={cn("text-white", HERO_BACKGROUND)} inner="max-w-4xl">
          <SectionTitle title={copy.learn.title} lang={lang} align="center" dark>
            {copy.learn.body}
          </SectionTitle>
          <CvssDemo copy={copy.learn.demo} />
        </Section>

        <Section>
          <SectionTitle title={copy.anywhere.title} lang={lang} />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="flex flex-col gap-8 overflow-hidden rounded-[28px] bg-[#EEF4F6] pt-6 sm:pt-9">
              <div className="flex max-w-[34em] flex-col gap-2 px-6 sm:px-9">
                <h3 className="text-2xl font-bold tracking-tight">{copy.anywhere.wide.title}</h3>
                <p className="text-[16px] leading-[1.8] text-neutral-600">{copy.anywhere.wide.body}</p>
              </div>
              {/* 詳細の列が見えるよう、右端をそろえて左と下をはみ出させる */}
              <div className="relative min-h-[380px] flex-1">
                <MacWindow shot={copy.hero.mac} className="absolute right-6 top-0 w-[860px] sm:right-9" />
              </div>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
              {copy.anywhere.tiles.map((tile) => (
                <div key={tile.title} className="flex flex-col justify-between gap-7 rounded-[28px] bg-[#EEF4F6] p-6 sm:p-9">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-2xl font-bold tracking-tight">{tile.title}</h3>
                    <p className="text-[16px] leading-[1.8] text-neutral-600">{tile.body}</p>
                  </div>
                  {tile.visual}
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section className="bg-[#E3EFF2]">
          <SectionTitle title={copy.privacy.title} lang={lang} align="center">
            {copy.privacy.body}
          </SectionTitle>
          <DataFlow {...copy.privacy.flow} colors={{ strong: "#127C91", soft: "#EAF5F7", line: "#BFD5DB" }} />
          <p className="mx-auto max-w-4xl text-center text-[13px] leading-[1.8] text-neutral-600">{copy.privacy.sources}</p>
        </Section>

        <Section>
          <SectionTitle title={copy.faq.title} lang={lang} align="center" />
          <Faq items={copy.faq.items} moreHref="/patchday/support" lang={lang} accentClassName={LINK} />
        </Section>

        <Section className="border-t border-black/5">
          <MakerNote contactHref="/patchday/support" lang={lang} accentClassName={LINK}>
            {copy.maker}
          </MakerNote>
        </Section>

        <section className={cn("text-white", HERO_BACKGROUND)}>
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-6 py-24 text-center">
            <PatchdayIcon className="h-20 w-20 ring-1 ring-white/20" alt="" />
            <h2 className="text-[clamp(30px,5vw,44px)] font-bold leading-[1.2] tracking-tight [text-wrap:balance]">
              <Lines lines={copy.closing.title} lang={lang} />
            </h2>
            <StoreButtons copy={copy} className="justify-center" />
            <p className="text-[14px] leading-[1.7] text-white/70">{copy.closing.note}</p>
          </div>
        </section>
      </main>

      <footer className="bg-[#F5F5F7]">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-8 text-xs leading-[1.8] text-neutral-500">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {copy.footer.links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-neutral-900">
                {link.label}
              </Link>
            ))}
          </div>
          {copy.footer.notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      </footer>
    </AppPage>
  );
}
