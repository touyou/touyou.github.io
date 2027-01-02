import type { Metadata } from "next";

/**
 * Programming Quiz のプライバシーポリシー。
 * 内容はアプリの実装（QuizLiT リポジトリ）だけを根拠にする。外部と通信するのは Google の広告と同意の SDK、
 * Private Cloud Compute（AI 出題）、Apple の年齢確認で、開発者のサーバーは無い。実装を変えたらここも直す。
 */
const EFFECTIVE_DATE = "2026-10-08";
const UPDATED_DATE = "2027-01-02";
const CONTACT_EMAIL = "contact@touyou.dev";

export const metadata: Metadata = {
  title: "プライバシーポリシー｜Programming Quiz",
  description: "Programming Quiz が扱う情報と、広告・AI 出題でのデータの扱い。",
};

export default function ProgrammingQuizPrivacyPage() {
  return (
    <>
      <h1>Programming Quiz プライバシーポリシー</h1>
      <p>制定日：{EFFECTIVE_DATE}／最終更新：{UPDATED_DATE}</p>

      <p>
        このポリシーは、touyou（以下「開発者」）が提供する iOS・iPadOS アプリ「Programming Quiz」（以下「本アプリ」）での情報の扱いを説明するものです。
      </p>
      <ul>
        <li>アカウント登録はありません</li>
        <li>開発者は、本アプリの利用者の情報を収集するサーバーを持っておらず、情報を受け取りません</li>
        <li>外部と通信するのは、広告を表示するとき、AI に問題をつくってもらうとき、年齢の確認が必要なときです</li>
      </ul>

      <h2>広告（Google AdMob）</h2>
      <p>
        本アプリは、ホーム画面に Google LLC の広告配信サービス「Google AdMob」の広告を表示します。広告の表示のため、Google Mobile Ads SDK が端末やアプリに関する情報（IP アドレス、端末の種類、OS のバージョン、広告の表示やタップの記録など）を Google に送信することがあります。
      </p>
      <p>
        本アプリを初めて開いたときに、App Tracking Transparency の仕組みで、広告識別子（IDFA）の利用を許可するかを確認します。
      </p>
      <ul>
        <li>許可した場合は、広告識別子を使って、興味により合った広告が表示されることがあります</li>
        <li>許可しない場合は、広告識別子を使わずに広告を表示します。本アプリの機能はすべて使えます</li>
      </ul>
      <p>
        選んだ内容は、iPhone・iPad の「設定」›「プライバシーとセキュリティ」›「トラッキング」でいつでも変えられます。広告の効果測定には、利用者を特定しない Apple の SKAdNetwork が使われることがあります。
      </p>
      <p>
        欧州経済領域・英国など、広告の同意が必要な地域では、トラッキングの確認の前に、Google の仕組みで広告のための情報の利用への同意を求めます。同意の内容は、「このアプリについて」の中の「広告のプライバシー設定」からいつでも変えられます。
      </p>
      <p>
        Google によるデータの扱いは、<a href="https://policies.google.com/privacy">Google のプライバシーポリシー</a>と
        <a href="https://policies.google.com/technologies/partner-sites">Google のサービスを使用するサイトやアプリから収集した情報の Google による使用</a>
        をご覧ください。
      </p>

      <h2>年齢の確認</h2>
      <p>
        年齢の確認が法律で決まっている地域では、起動したときに、Apple の仕組みで年齢の範囲をたずねます。18 歳未満と分かった方には広告を表示せず、トラッキングの確認もしません。答えは保存せず、開発者や第三者にも送信しません。
      </p>

      <h2>AI 出題（AIにおまかせ出題）</h2>
      <p>
        「AIにおまかせ出題」に入力したテーマは、問題をつくるために Apple の言語モデルに渡されます。どのモデルを使うかは、OS のバージョンと、そのときの状態で変わります。
      </p>
      <ul>
        <li>
          <strong>iOS 27・iPadOS 27 以降：</strong>Apple のサーバーで動く Private Cloud Compute を、使えるときは先に使います。このとき、入力したテーマはインターネットを通じて Apple に送られます
        </li>
        <li>
          <strong>Private Cloud Compute を使えないとき：</strong>オフラインのとき、1 日に使える回数の上限に届いたとき、混み合っているときなどは、端末の中で動くモデルに切り替えます
        </li>
        <li>
          <strong>iOS 26・iPadOS 26：</strong>端末の中で動くモデルだけを使います
        </li>
      </ul>
      <p>
        Apple は、Private Cloud Compute で処理するデータは保存されず、Apple も見ることができないと説明しています。リクエストの大きさや使った機能、処理にかかった時間など、内容を含まない限られた情報を Apple が受け取ることがあります。詳しくは <a href="https://www.apple.com/legal/privacy/data/en/intelligence-engine/">Apple の説明（英語）</a>をご覧ください。
      </p>
      <p>
        入力したテーマと、つくられた問題を、開発者が受け取ることはありません。本アプリがこれらを保存したり、広告に使ったりすることもありません。
      </p>

      <h2>端末に保存する情報</h2>
      <p>本アプリは、次の情報だけを端末の中に保存します。開発者には送信しません。</p>
      <ul>
        <li>初めて開いた日、よい成績を取った回数、レビューをお願いしたバージョン（お願いを出す時期を決めるため）</li>
        <li>新機能のお知らせを最後に表示したバージョン</li>
        <li>年齢の範囲を答えなかったことの記録（バージョン 2.5.1 でたずねた端末だけ。2.5.2 からは保存も利用もしません）</li>
        <li>広告の同意で選んだ内容（欧州など、同意をたずねる地域だけ。Google の仕組みが端末に保存します）</li>
      </ul>
      <p>
        選んだジャンル、回答、結果、AI 出題のテーマは保存しません。アプリを閉じると残りません。トラッキングの許可の選択は iOS・iPadOS が管理します。Google Mobile Ads SDK は、広告の表示のために端末内にデータを保存することがあります。
      </p>

      <h2>解析ツール</h2>
      <p>本アプリには、利用状況を解析するツールは組み込んでいません。</p>

      <h2>このポリシーの変更</h2>
      <p>本アプリの機能の変更にあわせて、このポリシーを改めることがあります。改めたときは、このページで内容と日付を更新します。</p>

      <h2>お問い合わせ</h2>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> までご連絡ください。<a href="/programming-quiz/support">サポート</a>のページもご覧ください。
      </p>
    </>
  );
}
