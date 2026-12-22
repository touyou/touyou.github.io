import type { Metadata } from "next";

const EFFECTIVE_DATE = "2026-12-22";
const CONTACT_EMAIL = "contact@touyou.dev";

export const metadata: Metadata = {
  title: "利用規約 — FFMultiplier",
  description: "FFMultiplier を使うときの取り決め。",
};

export default function FFMultiplierTermsPage() {
  return (
    <>
      <h1>FFMultiplier 利用規約</h1>
      <p>施行日：{EFFECTIVE_DATE}</p>

      <p>
        この規約は、個人でアプリを開発している touyou（以下「開発者」）が App Store と Google Play で配信している「FFMultiplier」（以下「本アプリ」）を使うときの取り決めです。本アプリを使った時点で、この規約に同意したものとみなします。
      </p>

      <h2>1. 料金</h2>
      <p>本アプリは無料で使えます。本アプリの中には、Google AdMob による広告が表示されます。</p>

      <h2>2. オンラインランキング</h2>
      <ul>
        <li>ランキングに登録したユーザー名と点数は、本アプリを使うほかの利用者にも表示されます</li>
        <li>開発者は、次の禁止事項にあたる名前や点数を、予告なく削除することがあります</li>
      </ul>

      <h2>3. 禁止事項</h2>
      <ul>
        <li>他人を傷つける、差別的・わいせつな、または他人になりすましたユーザー名を登録すること</li>
        <li>本アプリや通信を改変するなど、遊んだ結果ではない点数をランキングに登録すること</li>
        <li>ランキングのサーバーに過度の負荷をかけるなど、本アプリの運営を妨げること</li>
        <li>法令に違反すること</li>
      </ul>

      <h2>4. 情報の扱い</h2>
      <p>
        本アプリで扱う情報は、<a href="/ffmultiplier/privacy">プライバシーポリシー</a>のとおりに扱います。
      </p>

      <h2>5. 免責</h2>
      <ul>
        <li>本アプリは現状のまま提供します。開発者は、本アプリが特定の目的に合うこと、途切れず使えることを保証しません</li>
        <li>
          開発者は、本アプリの中断、ランキングの記録の消失、広告の内容、外部サービス（Google の Firebase・AdMob など）の障害によって生じた損害について、開発者に故意または重大な過失がある場合を除き、責任を負いません
        </li>
      </ul>

      <h2>6. 本アプリの変更・終了</h2>
      <p>開発者は、本アプリの内容を変えたり、配信やランキングの提供を終えたりすることがあります。</p>

      <h2>7. 規約の改定</h2>
      <p>この規約は、法令や本アプリの変更にあわせて改めることがあります。改めたときは、このページの内容と施行日を更新し、更新した時点から効力を持ちます。</p>

      <h2>8. 準拠法・裁判管轄</h2>
      <p>
        この規約は日本法に従って解釈します。本アプリに関する紛争は、東京地方裁判所を第一審の専属的合意管轄裁判所とします。ただし、利用者の住む国の法令で消費者に認められている権利は、この規約によって妨げられません。
      </p>

      <h2>9. お問い合わせ</h2>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> までご連絡ください。<a href="/ffmultiplier/support">サポート</a>のページもあわせてご覧ください。
      </p>

      <h1 lang="en">Terms of Use (English)</h1>
      <div lang="en">
        <p>Effective {EFFECTIVE_DATE}. This English version is provided for convenience; the Japanese version above prevails in the event of any discrepancy.</p>
        <p>
          These terms apply to FFMultiplier (&quot;the App&quot;), distributed on the App Store and Google Play by touyou, an individual developer (&quot;the developer&quot;). By using the App, you agree to these terms.
        </p>

        <h2>1. Price</h2>
        <p>The App is free to use. It shows ads served by Google AdMob.</p>

        <h2>2. Online Ranking</h2>
        <ul>
          <li>The user name and score you register in the ranking are shown to other users of the App</li>
          <li>The developer may delete names or scores that fall under the prohibited conduct below without notice</li>
        </ul>

        <h2>3. Prohibited Conduct</h2>
        <ul>
          <li>Registering a user name that is hurtful, discriminatory or obscene, or that impersonates someone else</li>
          <li>Registering a score that did not come from playing, for example by modifying the App or its network traffic</li>
          <li>Interfering with the operation of the App, for example by placing excessive load on the ranking server</li>
          <li>Violating any law</li>
        </ul>

        <h2>4. Your Information</h2>
        <p>
          Information handled by the App is treated as described in the <a href="/ffmultiplier/privacy">privacy policy</a> (in Japanese).
        </p>

        <h2>5. Disclaimers</h2>
        <ul>
          <li>The App is provided as is. The developer does not warrant that it fits any particular purpose or will be available without interruption</li>
          <li>
            The developer is not liable for damages arising from interruption of the App, loss of ranking records, the content of ads, or outages of external services (such as Google Firebase and AdMob), except in cases of the developer&apos;s intentional misconduct or gross negligence
          </li>
        </ul>

        <h2>6. Changes and Discontinuation</h2>
        <p>The developer may change the App, or stop distributing it or providing the ranking.</p>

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
