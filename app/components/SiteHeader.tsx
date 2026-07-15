"use client";

import { useState } from "react";

const NAV = [
  { href: "#products", label: "Products" },
  { href: "#facility", label: "Facility" },
  { href: "#contract-manufacturing", label: "Contract Manufacturing" },
  { href: "#heritage", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      data-site-header
      className="sticky top-0 z-(--z-sticky) border-b border-line bg-bg/90 backdrop-blur-sm"
    >
      <div
        aria-hidden="true"
        data-scroll-progress
        className="scroll-progress"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-(--gutter)">
        <a
          href="#top"
          className="text-xl font-bold tracking-tight text-ink"
          style={{ fontFamily: "var(--font-archivo)", fontStretch: "122%" }}
        >
          VINTOP
          <span className="ml-2 hidden text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-soft sm:inline">
            Products Pvt. Ltd.
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.9375rem] font-medium text-soft transition-colors duration-150 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#enquiry"
            className="rounded-full bg-brand px-4.5 py-2 text-[0.9375rem] font-semibold text-on-brand transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
          >
            Request a sample
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            {open ? (
              <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t border-line bg-bg px-(--gutter) pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-3.5 text-lg font-medium text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#enquiry"
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-full bg-brand px-5 py-3 text-center text-base font-semibold text-on-brand"
          >
            Request a sample
          </a>
        </nav>
      )}
    </header>
  );
}
