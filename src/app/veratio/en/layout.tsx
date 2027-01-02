import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { AppNav, DocsShell } from "@/components/app-lp";

export default function VeratioDocsLayoutEn({ children }: { children: ReactNode }) {
  return (
    <DocsShell lang="en"
      nav={
        <AppNav
          icon={<Image src="/veratio/icon.png" alt="Veratio icon" width={256} height={256} className="h-6 w-6 rounded-[22.5%]" />}
          name="Veratio"
          home="/veratio/en/support"
        >
          <Link href="/veratio/en/support" className="hover:text-neutral-900">
            Support
          </Link>
          <Link href="/veratio/en/privacy" className="hover:text-neutral-900">
            Privacy
          </Link>
        </AppNav>
      }
      footer={
        <>
          <Link href="/veratio/en/support">Support</Link>
          <Link href="/veratio/en/privacy">Privacy Policy</Link>
          <Link href="/veratio/support" lang="ja" hrefLang="ja">
            日本語
          </Link>
          <Link href="/">touyou.dev</Link>
        </>
      }
    >
      {children}
    </DocsShell>
  );
}
