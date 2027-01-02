import type { Metadata } from "next";

const EFFECTIVE_DATE = "2027-01-02";
const CONTACT_EMAIL = "contact@touyou.dev";

/** Veratio（iPhone アプリ）のプライバシーポリシー。記載はアプリのコードに合わせる。文を変えたら日本語と英語を一緒に直す。 */
export const metadata: Metadata = {
  title: "プライバシーポリシー｜Veratio",
  description: "Veratio が端末に保存するもの。",
  alternates: { languages: { ja: "https://www.touyou.dev/veratio/privacy", en: "https://www.touyou.dev/veratio/en/privacy" } },
};

export default function VeratioPrivacyPage() {
  return (
    <>
      <h1>Veratio プライバシーポリシー</h1>
      <p>施行日：{EFFECTIVE_DATE}</p>
      <p>このポリシーは、個人開発者 touyou（以下「開発者」）が提供する iPhone アプリ「Veratio」（以下「本アプリ」）に適用されます。</p>

      <h2>1. 概要</h2>
      <ul>
        <li>本アプリにアカウントやログインはありません。</li>
        <li>本アプリは通信をしません。進み具合や入力した内容が、開発者に送られることはありません。</li>
        <li>広告、アクセス解析、クラッシュレポートなどの第三者の SDK は含まれておらず、アプリやウェブサイトをまたいだトラッキングも行いません。</li>
      </ul>

      <h2>2. 保存するもの</h2>
      <p>次のものを端末内に保存します。ほかの端末との同期はしません。</p>
      <ul>
        <li><strong>進み具合</strong>：どのレッスンのどの場面を解いたか。</li>
        <li><strong>入力したことば</strong>：レッスンの中で入力したことばと計算の結果は、端末内の一時ファイルに書き込みます。次に式を動かすと上書きされます。</li>
        <li><strong>レッスンのタイトル</strong>：iPhone の検索でレッスンを見つけられるように、タイトル、分野、内容の説明を端末内の検索に登録します。</li>
      </ul>
      <p>アプリを削除すると、iPhone の中からこれらも消えます。iPhone のバックアップを取っている場合は、進み具合がバックアップに含まれます。バックアップは Apple の仕組みで行われ、開発者が見ることはできません。</p>

      <h2>3. Apple の仕組みを通じて渡るもの</h2>
      <ul>
        <li>Siri やショートカットから使うと、進み具合、今日の式とその答え、レッスンのタイトルや説明が、Siri やショートカットに渡ります。開いているレッスンがどれかも、Siri が分かるように iPhone に伝えます。</li>
        <li>iPhone の設定で App デベロッパとの共有を許可している場合、クラッシュの記録などが Apple を通じて開発者に届くことがあります。</li>
      </ul>

      <h2>4. 年齢の確認</h2>
      <p>年齢の確認が法律で決まっている地域では、起動したときに、Apple の仕組みで年齢の範囲をたずねます。答えは保存せず、開発者や第三者にも送信しません。答えによって、使える機能が変わることもありません。</p>

      <h2>5. お子さまの利用</h2>
      <p>年齢にかかわらず、利用者の個人情報を集めません。</p>

      <h2>6. このポリシーの変更</h2>
      <p>本アプリの機能の変更などに合わせて、このポリシーを変更することがあります。重要な変更がある場合は、このページでお知らせします。</p>

      <h2>7. お問い合わせ</h2>
      <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      <p>いただいたメールアドレスと内容は、返信のためにだけ使います。</p>
    </>
  );
}
