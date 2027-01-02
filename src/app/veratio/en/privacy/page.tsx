import type { Metadata } from "next";

const EFFECTIVE_DATE = "2027-01-02";
const CONTACT_EMAIL = "contact@touyou.dev";

/** Veratio（iPhone アプリ）のプライバシーポリシー。記載はアプリのコードに合わせる。文を変えたら日本語と英語を一緒に直す。 */
export const metadata: Metadata = {
  title: "Privacy Policy | Veratio",
  description: "What Veratio stores on your device.",
  alternates: { languages: { ja: "https://www.touyou.dev/veratio/privacy", en: "https://www.touyou.dev/veratio/en/privacy" } },
};

export default function VeratioPrivacyPageEn() {
  return (
    <>
      <h1>Veratio Privacy Policy</h1>
      <p>Effective date: {EFFECTIVE_DATE}</p>
      <p>This policy applies to Veratio, an iPhone app by touyou (“the developer”), an independent developer.</p>

      <h2>1. Summary</h2>
      <ul>
        <li>The app has no accounts or sign-in.</li>
        <li>The app doesn’t use the network. Your progress and anything you type are never sent to the developer.</li>
        <li>The app contains no third-party SDKs for ads, analytics or crash reports, and doesn’t track you across apps or websites.</li>
      </ul>

      <h2>2. What is stored</h2>
      <p>The following is stored on your device. It isn’t synced with other devices.</p>
      <ul>
        <li><strong>Progress:</strong> which scenes of which lessons you have solved.</li>
        <li><strong>Text you enter:</strong> words you type in a lesson and the results are written to temporary files on your device. They are overwritten the next time an expression runs.</li>
        <li><strong>Lesson titles:</strong> lesson titles, subjects and descriptions are added to the on-device search so you can find lessons from iPhone search.</li>
      </ul>
      <p>Deleting the app removes all of this from your iPhone. If you back up your iPhone, your progress is included in the backup. Backups are made by Apple’s system, and the developer can’t see them.</p>

      <h2>3. What may be shared through Apple</h2>
      <ul>
        <li>If you use the app through Siri or Shortcuts, your progress, the expression of the day and its answer, and lesson titles and descriptions are passed to Siri or Shortcuts. The app also tells iPhone which lesson is open, so that Siri can refer to it.</li>
        <li>If you have turned on sharing with app developers in iPhone settings, crash logs and similar data may reach the developer through Apple.</li>
      </ul>

      <h2>4. Age checks</h2>
      <p>Where the law requires age checks, the app asks for your age range through Apple’s system when it opens. The app doesn’t keep your answer or send it to the developer or anyone else, and your answer doesn’t change what you can do in the app.</p>

      <h2>5. Children</h2>
      <p>The app doesn’t collect personal information from anyone, whatever their age.</p>

      <h2>6. Changes to this policy</h2>
      <p>This policy may change as the app changes. Important changes will be announced on this page.</p>

      <h2>7. Contact</h2>
      <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      <p>Your email address and message are used only to reply to you.</p>
    </>
  );
}
