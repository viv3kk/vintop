import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preview paused — Yourwebjourney",
  description: "This preview is temporarily unavailable. Contact Yourwebjourney to restore access.",
  robots: { index: false, follow: false },
};

export default function Blocked() {
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center justify-center px-(--gutter) py-16 text-center">
      <div className="w-full max-w-xl">
        <p className="type-caps text-brand">Yourwebjourney</p>

        <h1 className="type-display mt-5 text-ink">This preview has been paused</h1>

        <p className="type-lead mx-auto mt-6 max-w-md text-soft">
          The demo for this site is temporarily unavailable. To restore access
          and continue, please get in touch with the Yourwebjourney team — we&rsquo;ll
          have it back up right away.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://yourwebjourney.com/contact/"
            className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 font-semibold text-on-brand transition-transform hover:scale-[1.03] focus-visible:scale-[1.03]"
          >
            Contact Yourwebjourney
          </a>
          <a
            href="https://wa.me/919663949150"
            className="inline-flex items-center justify-center rounded-full border border-line px-7 py-3.5 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            Chat on WhatsApp
          </a>
        </div>

        <p className="type-caps mt-10 text-soft">
          <a
            href="mailto:hello@yourwebjourney.com"
            className="underline decoration-line underline-offset-4 transition-colors hover:text-ink"
          >
            hello@yourwebjourney.com
          </a>
        </p>
      </div>
    </div>
  );
}
