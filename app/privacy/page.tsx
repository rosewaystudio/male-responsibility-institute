import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { legal, site } from "@/lib/content";

export const metadata: Metadata = {
  title: `Privacy Policy · ${site.name}`,
  description: `How the ${site.name} website collects and uses information.`,
};

export default function PrivacyPage() {
  const email = legal.privacyEmail;
  return (
    <LegalPage title="Privacy Policy" updated={legal.privacyUpdated}>
      <p className="legal-lede">
        This policy explains what information the {legal.entity} (&ldquo;MRI,&rdquo; &ldquo;we&rdquo;) collects through
        this website, how we use it, and the choices you have. We keep it short because we collect very little.
      </p>

      <h2>What this policy covers</h2>
      <p>
        This policy covers this website only. Information about students that MRI handles while working inside a school
        is governed by our agreement with that school and by student privacy laws such as FERPA, not by this policy.
      </p>

      <h2>What we collect</h2>
      <p>We only collect what you choose to send us:</p>
      <ul>
        <li>
          <strong>School inquiry form:</strong> your name, role, school or district, email, phone number (optional), grade
          levels, the approximate number of students, when you&apos;d like to start, and anything you write in the message
          box.
        </li>
        <li>
          <strong>Email sign-up:</strong> your email address.
        </li>
      </ul>
      <p>
        Please don&apos;t include students&apos; names or other personal details about individual students in the
        inquiry form. We don&apos;t need them to start a conversation.
      </p>
      <p>
        Like nearly every website, our hosting provider automatically processes basic technical information, such as your
        IP address and browser type, to deliver pages and protect the site from abuse. We don&apos;t use this to identify
        you.
      </p>

      <h2>Cookies and tracking</h2>
      <p>
        This website does not use advertising cookies, analytics or tracking tools, and it does not load fonts or scripts
        from third-party trackers. If that changes, we will update this policy first.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To reply to your inquiry, set up a call, and prepare a proposal for your school.</li>
        <li>To send our email updates, if you signed up for them.</li>
        <li>To keep basic records of our conversations with schools.</li>
      </ul>
      <p>We do not sell your information, and we do not share it with anyone for advertising.</p>

      <h2>Who we share it with</h2>
      <p>
        We share information only with service providers that help us run this website and send email, and only so they
        can do that work for us
        {legal.providers.length > 0 ? `: ${legal.providers.join("; ")}.` : "."} We may also disclose information if the
        law requires it.
      </p>

      <h2>Email updates</h2>
      <p>
        Every email we send includes a link to unsubscribe. You can also ask to be removed by writing to{" "}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep inquiry details for as long as we need them to respond and to keep reasonable business records. We keep
        your sign-up email until you unsubscribe.
      </p>

      <h2>Children</h2>
      <p>
        This website is meant for educators, parents and other adults. It is not directed to children under 13, and we do
        not knowingly collect their personal information. If you believe a child has sent us information, contact us and
        we will delete it.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete the information you&apos;ve sent us by emailing{" "}
        <a href={`mailto:${email}`}>{email}</a>. We&apos;ll respond within a reasonable time.
      </p>

      <h2>Security</h2>
      <p>
        We take reasonable steps to protect the information you send us. The site is served over an encrypted (HTTPS)
        connection. No method of sending or storing information is completely secure, so we can&apos;t guarantee absolute
        security.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy, we&apos;ll post the new version here and update the date at the top of the page.
      </p>

      <h2>Contact us</h2>
      <p>
        {legal.entity}
        <br />
        {legal.mailingAddress ? (
          <>
            {legal.mailingAddress}
            <br />
          </>
        ) : null}
        <a href={`mailto:${email}`}>{email}</a>
      </p>
    </LegalPage>
  );
}
