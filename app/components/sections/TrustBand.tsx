/*
  Chapter 7: trust — only claims the documents support. No invented ISO
  badges, no fake logo walls (the contract book is NDA-bound); stamps
  press in for what is real, and the rest is an honest line.
*/

const STAMPS = [
  {
    title: "FSSAI standardised",
    detail: "Every product covered under FSSAI standardised categories.",
  },
  {
    title: "In-house QA & application lab",
    detail: "Each batch tested before release; recipes proven in application.",
  },
  {
    title: "NDA before every project",
    detail: "Contract work begins with confidentiality, not after it.",
  },
];

export default function TrustBand() {
  return (
    <section aria-label="Quality and trust" className="bg-surface py-(--space-section)">
      <div className="mx-auto max-w-6xl px-(--gutter)">
        <h2 className="type-h2 max-w-[24ch] text-ink">
          Quality you can audit, not just read about.
        </h2>

        <ul className="mt-12 grid gap-6 sm:grid-cols-3">
          {STAMPS.map((stamp) => (
            <li key={stamp.title} data-fx-stamp className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="stamp flex h-14 w-14 flex-none items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5 l4.5 4.5 L19 7.5" />
                </svg>
              </span>
              <div>
                <h3 className="type-h3 text-ink">{stamp.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-soft">
                  {stamp.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-[62ch] border-t border-line pt-6 text-[0.9375rem] leading-relaxed text-soft">
          Licence numbers, certificates and client references are shared
          during enquiries — much of the contract-manufacturing book is under
          NDA, which is exactly how our partners prefer it.
        </p>
      </div>
    </section>
  );
}
