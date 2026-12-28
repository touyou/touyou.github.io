import type { Metadata } from "next";

/**
 * チェケラのプライバシーポリシー。iOS 版について書いてあることは、すべて iOS 版の実装（CheckItOut リポジトリ）で確かめたもの。
 * - マイク：Checkitout/Audio/AudioEngine.swift の Recorder（録音は一時フォルダの temp.wav → 保存で Documents/<UUID>.wav に移す）
 * - 一覧：Checkitout/Model/SoundData.swift（SwiftData。entitlements がなく CloudKit 同期はしない）
 * - 取り込み：Checkitout/Audio/SoundFileImporter.swift（選んだファイルの写しを WAV にして Documents に保存。元のファイルは変えない）
 * - 共有：Checkitout/Intents/SoundEntity.swift（一時フォルダに名前を付けた写しを作って渡す。最初から入っている音は渡さない）
 * - 削除：Checkitout/Services/SoundLibraryService.swift の delete（録音や取り込んだ音のファイルも消す）
 * - エフェクト：Checkitout/Audio/VoiceEffect.swift（端末の中で処理し、一時フォルダの temp-effect.wav に書き出す）
 * - 年齢の範囲：Services/AgeRangeRequest.swift、チップ：Services/TipJar.swift、レビューの記録：Services/ReviewPrompt.swift
 * - Siri：CheckitoutShortcuts.swift（音の名前を updateAppShortcutParameters でシステムに渡す）
 * - 外部ライブラリは、旧版のデータを移すためだけの RealmSwift のみ（Services/Migration.swift）。通信するコードはない。
 * アプリの実装を変えたら、ここも直す。
 *
 * Android 版は CheckItOutAndroid リポジトリ（1.2.1）で確かめたもの。
 * - マイクの許可は MainActivity.kt が起動時に求め、許可がないと終了する。録音は RecorderViewModel.kt がアプリの領域に保存する
 * - 一覧から音を消す操作はない。通信・広告・解析のライブラリもない
 */
const EFFECTIVE_DATE = "2026-12-28";
const CONTACT_EMAIL = "contact@touyou.dev";

export const metadata: Metadata = {
  title: "プライバシーポリシー｜チェケラ",
  description: "チェケラが扱う情報と、その保存場所。",
};

export default function CheckitoutPrivacyPage() {
  return (
    <>
      <h1>
        {/* 語の途中で折り返さないよう、まとまりごとに区切る */}
        <span className="inline-block">チェケラ</span> <span className="inline-block">プライバシーポリシー</span>
      </h1>
      <p>施行日：{EFFECTIVE_DATE}</p>

      <p>このポリシーは、App Store で配信している iPhone・iPad 版と、Google Play で配信している Android 版のチェケラを対象としています。</p>
      <p>
        チェケラは、あなたが録音した音や取り込んだ音と、その名前・パッドへの割り当てを、お使いの端末の中にのみ保存します。開発者がその内容を受け取ったり、閲覧したりすることはありません。
      </p>
      <ul>
        <li>アカウント登録はありません</li>
        <li>広告、アクセス解析、トラッキングの仕組みは組み込んでいません</li>
        <li>音や一覧を、アプリが開発者のサーバーや第三者へ送信することはありません</li>
      </ul>

      <h2>マイクの使用</h2>
      <p>
        チェケラは、音を録音してパッドに割り当てるためにマイクを使います。マイクの使用の許可は、iPhone・iPad 版では録音パネルを開いたときに、Android 版では初めて起動したときに求めます。マイクを使うのは、「REC」を押して録り始めてから「STOP」で止めるまでの間だけです。Siri やショートカットから録音を始めるときも、開くのは録音パネルまでで、「REC」を押すまで録音しません。
      </p>
      <p>録音中に表示する波形は、そのときの音量から作るもので、保存しません。録った音にかけるエフェクトは、端末の中で処理します。</p>
      <p>
        マイクの許可は、iPhone・iPad では「設定」›「プライバシーとセキュリティ」›「マイク」から、Android では端末の「設定」のアプリの権限から、いつでも取り消せます。iPhone・iPad 版は、取り消しても録音以外の機能をそのまま使えます。Android 版は、マイクの許可がないと起動したときに閉じます。
      </p>

      <h2>音の取り込みと共有（iPhone・iPad 版）</h2>
      <p>
        ファイルから取り込むときは、あなたが選んだ音声ファイルだけを読み、写しを WAV にしてアプリの中に保存します。元のファイルは変えません。
      </p>
      <p>
        共有を選んだときは、その音のファイルを、あなたが選んだ相手やアプリに渡します。渡した先での扱いは、その相手やアプリによります。
      </p>

      <h2>端末に保存するもの</h2>
      <ul>
        <li>保存した録音と、取り込んだ音の写し（音声ファイル）</li>
        <li>音の名前、割り当てたパッド、一覧での並び順</li>
      </ul>
      <p>
        これらはアプリの領域の中に保存され、クラウドで同期することはありません。ただし、端末のバックアップの設定によっては、iCloud バックアップや Google のバックアップ、コンピュータへのバックアップに含まれることがあります。
      </p>
      <p>
        iPhone・iPad 版では、録音したあと保存しなかった音や、聞きくらべるために作ったエフェクト付きの音が、アプリの一時フォルダに残ることがあります。これらは、次に同じ操作をしたときに上書きされます。音を共有するときに作る写しも、一時フォルダに残ることがあります。
      </p>
      <p>iPhone・iPad 版では、このほかに次の情報を端末の中に保存します。</p>
      <ul>
        <li>「触れた瞬間に鳴らす」の設定</li>
        <li>初めて開いた日、音を保存した回数、レビューをお願いしたバージョン（お願いを出す時期を決めるため）</li>
        <li>新機能のお知らせを最後に確認したバージョン</li>
        <li>年齢の範囲をたずねたことの記録（バージョン 1.6.1 で使った端末だけ。答えは含みません）</li>
        <li>チップの取引の番号（送った回数を表示するため）</li>
      </ul>
      <p>iPhone・iPad 版を以前のバージョンから更新した場合は、最初の起動時に、それまでの一覧を端末の中で新しい形式に移し、古い形式のデータを削除します。</p>

      <h2>Siri とショートカット（iPhone・iPad 版）</h2>
      <p>
        音の名前を言って鳴らせるように、一覧にある音の名前を、iPhone・iPad の Siri とショートカットの仕組みに渡します。開発者には届きません。Siri に話しかけた内容の扱いは、Apple のプライバシーポリシーをご覧ください。
      </p>

      <h2>年齢の確認（iPhone・iPad 版）</h2>
      <p>
        年齢の確認が法律で決まっている地域では、起動したときに、Apple の仕組みで年齢の範囲をたずねます。答えは保存せず、開発者や第三者にも送信しません。答えによって、使える機能が変わることもありません。
      </p>

      <h2>チップ（iPhone・iPad 版）</h2>
      <p>「開発を応援する」から送るチップの支払いは、Apple が処理します。開発者が、カード番号などの支払いの情報を受け取ることはありません。</p>

      <h2>データの削除</h2>
      <p>
        iPhone・iPad 版では、一覧で音を左にスワイプして削除すると、その音のファイル（録音、または取り込んだ写し）も端末から削除されます。共有した先のファイルと、取り込む前の元のファイルは消えません。Android 版には、音を 1 つずつ削除する機能はありません。どちらの版も、アプリを端末から削除すると、アプリの中の音と一覧はすべて削除されます。
      </p>

      <h2>このポリシーの変更</h2>
      <p>内容を変更するときは、このページを更新し、施行日を改めます。</p>

      <h2>お問い合わせ</h2>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> までご連絡ください。<a href="/checkitout/support">サポート</a>のページもあわせてご覧ください。
      </p>
    </>
  );
}
