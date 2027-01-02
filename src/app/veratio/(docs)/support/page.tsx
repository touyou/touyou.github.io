import type { Metadata } from "next";

const CONTACT_EMAIL = "contact@touyou.dev";

/** Veratio のサポート。手順のボタン名はアプリの表記に合わせる。文を変えたら日本語と英語を一緒に直す。 */
export const metadata: Metadata = {
  title: "サポート｜Veratio",
  description: "Veratio のよくある質問とお問い合わせ先。",
  alternates: { languages: { ja: "https://www.touyou.dev/veratio/support", en: "https://www.touyou.dev/veratio/en/support" } },
};

export default function VeratioSupportPage() {
  return (
    <>
      <h1>Veratio サポート</h1>
      <p>Veratio は、コンピューターの考え方を、カードや駒を動かしながら学ぶ iPhone アプリです。iOS 27.1 以降で使えます。</p>

      <h2>お問い合わせ</h2>
      <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> までご連絡ください。iPhone の機種、iOS のバージョン、どの場面で何が起きたかを書いていただけると助かります。</p>

      <h2>よくある質問</h2>
      <h3>進み具合を最初に戻せますか？</h3>
      <p>解いた記録だけを消すボタンはありません。ホーム画面の「App を削除」でアプリを消して入れ直すと、最初の状態に戻ります（「設定」›「一般」›「iPhone ストレージ」の「App を取り除く」では記録が残ります）。解いた場面は、レッスンの画面のバーにある番号付きリストのボタン（場面を選ぶ）から、いつでもやり直せます。</p>
      <h3>ほかの iPhone と進み具合は同期されますか？</h3>
      <p>同期はしません。進み具合は、解いた iPhone の中にだけあります。</p>
      <h3>インターネットにつながっていなくても使えますか？</h3>
      <p>使えます。式の計算はすべて iPhone の中で行い、通信はしません。</p>
      <h3>「Haskell を動かせませんでした」と表示されます</h3>
      <p>App スイッチャーで Veratio を上にスワイプして終了し、開き直してから、もう一度試してください。直らないときは、上のメールアドレスまでお知らせください。</p>
      <h3>Siri やショートカットから使えますか？</h3>
      <p>使えます。Siri に「ベラシオの続き」「ベラシオの今日の式」「ベラシオの進み具合」のように話しかけてください。ショートカット App にも、同じ操作があります。</p>

      <h2>使っているソフトウェア</h2>
      <p>式は、オープンソースの Haskell 処理系 MicroHs で動かしています。Veratio は個人が開発しているアプリで、MicroHs や Haskell の開発元が提供、公認するものではありません。権利の表示は、アプリの「このアプリについて」で見られます。</p>
    </>
  );
}
