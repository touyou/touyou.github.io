import type { Metadata } from "next";

const EFFECTIVE_DATE = "2026-12-28";
const CONTACT_EMAIL = "contact@touyou.dev";

export const metadata: Metadata = {
  title: "利用規約｜チェケラ",
  description: "チェケラを使うときの取り決め。",
};

export default function CheckitoutTermsPage() {
  return (
    <>
      <h1>
        <span className="inline-block">チェケラ</span> <span className="inline-block">利用規約</span>
      </h1>
      <p>施行日：{EFFECTIVE_DATE}</p>

      <p>
        この規約は、個人でアプリを開発している touyou（以下「開発者」）が App Store と Google Play で配信している「チェケラ」（以下「本アプリ」）を使うときの取り決めです。本アプリを使った時点で、この規約に同意したものとみなします。
      </p>

      <h2>1. 料金</h2>
      <p>
        本アプリは無料で使えます。アプリ内で任意の支払い（チップ）を受け付けている場合、その購入と返金は、購入したストア（App Store・Google Play）の規約に従います。販売についての表記は<a href="/legal">特定商取引法に基づく表記</a>にあります。
      </p>

      <h2>2. 録音した音と取り込んだ音</h2>
      <ul>
        <li>本アプリで録音した音や、本アプリに取り込んだ音の権利は、利用者や元の音の権利者にあり、開発者は受け取りません</li>
        <li>これらの音は端末の中にだけ保存します（端末のバックアップには含まれることがあります）。利用者が共有した音は、選んだ相手やアプリに渡ります。アプリや端末のデータを削除すると音も消えるため、必要な音は利用者自身で管理してください</li>
      </ul>

      <h2>3. 禁止事項</h2>
      <ul>
        <li>相手の同意なく会話などを録音し、その人の権利を侵害すること</li>
        <li>録音した音や取り込んだ音を使って（共有を含みます）、他人の著作権などの権利を侵害すること</li>
        <li>法令に違反すること</li>
      </ul>

      <h2>4. 情報の扱い</h2>
      <p>
        本アプリで扱う情報は、<a href="/checkitout/privacy">プライバシーポリシー</a>のとおりに扱います。
      </p>

      <h2>5. 免責</h2>
      <ul>
        <li>本アプリは現状のまま提供します。開発者は、本アプリが特定の目的に合うこと、途切れず使えることを保証しません</li>
        <li>開発者は、録音した音や取り込んだ音の消失や、本アプリの使用によって生じた損害について、開発者に故意または重大な過失がある場合を除き、責任を負いません</li>
      </ul>

      <h2>6. 本アプリの変更・終了</h2>
      <p>開発者は、本アプリの内容を変えたり、配信を終えたりすることがあります。</p>

      <h2>7. 規約の改定</h2>
      <p>この規約は、法令や本アプリの変更にあわせて改めることがあります。改めたときは、このページの内容と施行日を更新し、更新した時点から効力を持ちます。</p>

      <h2>8. 準拠法・裁判管轄</h2>
      <p>
        この規約は日本法に従って解釈します。本アプリに関する紛争は、東京地方裁判所を第一審の専属的合意管轄裁判所とします。ただし、利用者の住む国の法令で消費者に認められている権利は、この規約によって妨げられません。
      </p>

      <h2>9. お問い合わせ</h2>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> までご連絡ください。<a href="/checkitout/support">サポート</a>のページもあわせてご覧ください。
      </p>

      <h1 lang="en">Terms of Use (English)</h1>
      <div lang="en">
        <p>Effective {EFFECTIVE_DATE}. This English version is provided for convenience; the Japanese version above prevails in the event of any discrepancy.</p>
        <p>
          These terms apply to CheckItOut (&quot;the App&quot;), distributed on the App Store and Google Play by touyou, an individual developer (&quot;the developer&quot;). By using the App, you agree to these terms.
        </p>

        <h2>1. Price</h2>
        <p>
          The App is free to use. Where the App accepts optional payments (tips), purchases and refunds follow the terms of the store you bought from (App Store or Google Play).
        </p>

        <h2>2. Your Recordings and Imported Sounds</h2>
        <ul>
          <li>Rights in sounds you record or import stay with you or the original rights holders; the developer does not acquire them</li>
          <li>These sounds are stored only on your device, though your device backups may include them. A sound you share goes to the person or app you choose. Your sounds are lost if you delete the App or the device data, so please keep copies of anything you need</li>
        </ul>

        <h2>3. Prohibited Conduct</h2>
        <ul>
          <li>Recording conversations or other people without their consent in a way that infringes their rights</li>
          <li>Using recorded or imported sounds, including by sharing them, to infringe copyright or other rights of others</li>
          <li>Violating any law</li>
        </ul>

        <h2>4. Your Information</h2>
        <p>
          Information handled by the App is treated as described in the <a href="/checkitout/privacy">privacy policy</a> (in Japanese).
        </p>

        <h2>5. Disclaimers</h2>
        <ul>
          <li>The App is provided as is. The developer does not warrant that it fits any particular purpose or will be available without interruption</li>
          <li>
            The developer is not liable for loss of recorded or imported sounds or other damages arising from use of the App, except in cases of the developer&apos;s intentional misconduct or gross negligence
          </li>
        </ul>

        <h2>6. Changes and Discontinuation</h2>
        <p>The developer may change the App or stop distributing it.</p>

        <h2>7. Revisions to These Terms</h2>
        <p>These terms may be revised to reflect changes in law or in the App. Revisions update this page and its effective date, and take effect when published.</p>

        <h2>8. Governing Law and Jurisdiction</h2>
        <p>
          These terms are governed by the laws of Japan, and the Tokyo District Court has exclusive jurisdiction as the court of first instance. This does not limit any rights you have as a consumer under the laws of the country where you live.
        </p>

        <h2>9. Contact</h2>
        <p>
          Please contact <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </>
  );
}
