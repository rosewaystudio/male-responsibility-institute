import Image from "next/image";
import type { ReactNode } from "react";
import SmartLink from "@/components/SmartLink";
import { site } from "@/lib/content";

// Shared shell for the privacy policy and accessibility statement.
export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="/" aria-label={`${site.name}, home`}>
            <Image className="brand-logo" src="/images/mri-logo-light.png" alt={site.name} width={905} height={595} priority />
          </a>
          <a className="legal-back" href="/">
            <span aria-hidden="true">←</span> Back to home
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="legal">
        <div className="wrap legal-wrap">
          <h1>{title}</h1>
          <p className="legal-updated">Last updated {updated}</p>
          {children}
        </div>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-credit legal-foot">
            <p>
              © {new Date().getFullYear()} {site.name} · Website powered by{" "}
              <SmartLink href={site.credit.href}>{site.credit.label}</SmartLink>
            </p>
            <nav className="foot-legal" aria-label="Legal">
              <a href="/privacy">Privacy Policy</a>
              <a href="/accessibility">Accessibility</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
