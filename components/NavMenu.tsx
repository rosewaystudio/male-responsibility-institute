"use client";

import { useEffect, useState } from "react";

type Link = { href: string; label: string };

// Menu button for narrower screens, where the section links don't fit in the bar.
export default function NavMenu({ links }: { links: Link[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 1040 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="nav-menu">
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={`burger${open ? " is-open" : ""}`} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      <nav id="nav-panel" className={`nav-panel${open ? " is-open" : ""}`} aria-label="Sections" hidden={!open}>
        <div className="wrap">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)}>
            Buy a Book
          </a>
        </div>
      </nav>
    </div>
  );
}
