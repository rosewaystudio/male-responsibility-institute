import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { legal, site } from "@/lib/content";

export const metadata: Metadata = {
  title: `Accessibility · ${site.name}`,
  description: `The ${site.name}'s commitment to an accessible website, and how to reach us about a barrier.`,
};

export default function AccessibilityPage() {
  const email = legal.privacyEmail;
  const phone = site.contact.phone;
  return (
    <LegalPage title="Accessibility Statement" updated={legal.accessibilityUpdated}>
      <p className="legal-lede">
        The {legal.entity} wants everyone, including people with disabilities, to be able to learn about our work and
        reach us through this website.
      </p>

      <h2>Our goal</h2>
      <p>
        We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. These guidelines explain how to
        make web content easier to use for people who are blind or have low vision, are deaf or hard of hearing, or have
        motor, speech or cognitive disabilities.
      </p>

      <h2>What we&apos;ve done</h2>
      <ul>
        <li>Pages use a clear heading structure and landmarks so screen readers can move through them easily.</li>
        <li>
          Every part of the site works with a keyboard, focus is clearly visible, and a &ldquo;Skip to content&rdquo; link
          appears first.
        </li>
        <li>Text and buttons meet WCAG contrast requirements against their backgrounds.</li>
        <li>Photos and book covers have text descriptions.</li>
        <li>Every form field has a visible label, and form errors are announced to screen readers.</li>
        <li>The photo gallery never moves on its own, and animation is reduced if your device asks for less motion.</li>
        <li>The layout adjusts to phones and tablets and holds up when text is enlarged to 200%.</li>
      </ul>

      <h2>Known limitations</h2>
      <ul>
        <li>
          Links to outside sites, such as book listings on Amazon, lead to pages we don&apos;t control and that may not be
          fully accessible.
        </li>
        <li>News items may link to articles or videos from other outlets, whose accessibility we can&apos;t guarantee.</li>
      </ul>

      <h2>How we check</h2>
      <p>
        We review the site ourselves using keyboard-only navigation, screen reader spot checks and automated contrast and
        accessibility tests, and we recheck when we make significant changes.
      </p>

      <h2>Tell us about a barrier</h2>
      <p>
        If anything on this site is hard for you to use, or you&apos;d like information in another format, please let us
        know. Tell us the page and what happened, and we&apos;ll reply within {legal.accessibilityReplyDays} business days.
      </p>
      <ul>
        <li>
          Email: <a href={`mailto:${email}`}>{email}</a>
        </li>
        <li>
          Phone: <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
        </li>
      </ul>
    </LegalPage>
  );
}
