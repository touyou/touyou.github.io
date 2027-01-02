import type { Metadata } from "next";

const CONTACT_EMAIL = "contact@touyou.dev";

/** Veratio のサポート。手順のボタン名はアプリの表記に合わせる。文を変えたら日本語と英語を一緒に直す。 */
export const metadata: Metadata = {
  title: "Support | Veratio",
  description: "Questions about Veratio, and how to get in touch.",
  alternates: { languages: { ja: "https://www.touyou.dev/veratio/support", en: "https://www.touyou.dev/veratio/en/support" } },
};

export default function VeratioSupportPageEn() {
  return (
    <>
      <h1>Veratio Support</h1>
      <p>Veratio is an iPhone app for learning the ideas behind computing by moving cards and pieces. It requires iOS 27.1 or later.</p>

      <h2>Contact</h2>
      <p>Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. It helps if you include your iPhone model, iOS version, and what happened in which scene.</p>

      <h2>Questions</h2>
      <h3>Can I reset my progress?</h3>
      <p>There is no button that clears only your progress. Choose Delete App on the Home Screen and install it again to start over. (Offload App, in Settings › General › iPhone Storage, keeps your progress.) You can replay any scene you’ve solved from the numbered list button (Choose a Scene) in the lesson’s toolbar.</p>
      <h3>Is my progress synced with my other iPhone?</h3>
      <p>No. Your progress stays on the iPhone where you solved the scenes.</p>
      <h3>Does it work offline?</h3>
      <p>Yes. Everything runs on your iPhone, and the app doesn’t use the network.</p>
      <h3>It says “Couldn’t run Haskell.”</h3>
      <p>Swipe Veratio up in the App Switcher to quit it, open it again, and try once more. If that doesn’t help, write to the address above.</p>
      <h3>Can I use Siri and Shortcuts?</h3>
      <p>Yes. You can continue learning, open a lesson, check your progress, or hear the expression of the day. The same actions are in the Shortcuts app.</p>

      <h2>Software used</h2>
      <p>Expressions run on MicroHs, an open source implementation of Haskell. Veratio is made by an independent developer and is not provided or endorsed by the developers of MicroHs or Haskell. Licenses are listed in the app under About Veratio.</p>
    </>
  );
}
