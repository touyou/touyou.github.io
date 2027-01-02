import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { AppNav, DocsShell } from "@/components/app-lp";

export default function VeratioDocsLayout({ children }: { children: ReactNode }) {
  return (
    <DocsShell
      nav={
        <AppNav
          icon={<Image src="/veratio/icon.png" alt="Veratio のアイコン" width={256} height={256} className="h-6 w-6 rounded-[22.5%]" />}
          name="Veratio"
          home="/veratio/support"
        >
          <Link href="/veratio/support" className="hover:text-neutral-900">
            サポート
          </Link>
          <Link href="/veratio/privacy" className="hover:text-neutral-900">
            プライバシー
          </Link>
        </AppNav>
      }
      footer={
        <>
          <Link href="/veratio/support">サポート</Link>
          <Link href="/veratio/privacy">プライバシーポリシー</Link>
          <Link href="/veratio/en/support" lang="en" hrefLang="en">
            English
          </Link>
          <Link href="/">touyou.dev</Link>
        </>
      }
    >
      {children}
    </DocsShell>
  );
}
