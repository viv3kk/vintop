/*
  Chapter 5: Walk the Line. A pouch physically travels the cable from
  station to station (desktop, pinned + scrubbed); each station plays a
  small vector vignette of the real process. Mobile gets the vertical
  rail with the same vignettes triggered in view.
*/

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function SourcingVignette() {
  return (
    <svg className="vignette" viewBox="0 0 72 56" aria-hidden="true">
      <g className="vg-bag" {...STROKE}>
        <path d="M12 22 h20 v22 a4 4 0 0 1 -4 4 h-12 a4 4 0 0 1 -4 -4 Z" />
        <path d="M17 22 l3 -7 h4 l3 7" />
      </g>
      <g className="vg-bag" {...STROKE}>
        <path d="M40 30 h22 v14 a4 4 0 0 1 -4 4 h-14 a4 4 0 0 1 -4 -4 Z" />
        <path d="M46 30 l2.5 -6 h5 l2.5 6" />
      </g>
    </svg>
  );
}

function BlendingVignette() {
  return (
    <svg className="vignette" viewBox="0 0 72 56" aria-hidden="true">
      <g {...STROKE}>
        <path d="M10 24 a26 22 0 0 0 52 0" />
        <path d="M8 24 h56" />
      </g>
      <g className="vg-spin" {...STROKE}>
        <path d="M36 10 v26" />
        <path d="M28 34 h16" />
        <circle cx="36" cy="10" r="3" />
      </g>
    </svg>
  );
}

function QaVignette() {
  return (
    <svg className="vignette" viewBox="0 0 72 56" aria-hidden="true">
      <g {...STROKE}>
        <path d="M30 8 h12 M32 8 v12 L20 42 a6 6 0 0 0 5.5 8 h21 a6 6 0 0 0 5.5 -8 L40 20 V8" />
        <path d="M26 34 h20" />
      </g>
      <circle className="vg-bubble" cx="32" cy="42" r="2.2" {...STROKE} />
      <circle className="vg-bubble" cx="39" cy="44" r="1.7" {...STROKE} />
      <circle className="vg-bubble" cx="36" cy="39" r="1.4" {...STROKE} />
    </svg>
  );
}

function PackingVignette() {
  return (
    <svg className="vignette" viewBox="0 0 72 56" aria-hidden="true">
      <g {...STROKE}>
        <path d="M22 14 h28 v30 a4 4 0 0 1 -4 4 h-20 a4 4 0 0 1 -4 -4 Z" />
        <path d="M28 30 h16 M28 36 h10" opacity="0.6" />
      </g>
      <path className="vg-seal" d="M22 20 h28" {...STROKE} strokeWidth={4} />
    </svg>
  );
}

function DispatchVignette() {
  return (
    <svg className="vignette" viewBox="0 0 72 56" aria-hidden="true">
      <g className="vg-truck">
        <g {...STROKE}>
          <rect x="4" y="16" width="34" height="22" rx="2" />
          <path d="M38 22 h14 l10 9 v7 h-24 Z" />
        </g>
        <g className="vg-wheel vg-spin" {...STROKE}>
          <circle cx="16" cy="44" r="6" />
          <path d="M12 44 h8" />
        </g>
        <g className="vg-wheel vg-spin" {...STROKE}>
          <circle cx="52" cy="44" r="6" />
          <path d="M48 44 h8" />
        </g>
      </g>
    </svg>
  );
}

const STATIONS = [
  {
    step: "01",
    title: "Sourcing",
    body: "Raw materials sourced primarily within India — the Make-in-India commitment, applied to inputs first.",
    Vignette: SourcingVignette,
  },
  {
    step: "02",
    title: "Blending",
    body: "Various-capacity blenders and mixers for powder and liquid lines, in zones demarcated against cross-contamination.",
    Vignette: BlendingVignette,
  },
  {
    step: "03",
    title: "QA & application lab",
    body: "Every batch through the in-house laboratory; every recipe standardised under FSSAI before release.",
    Vignette: QaVignette,
  },
  {
    step: "04",
    title: "Packing",
    body: "Automated weigh-fillers and high-speed FFS machines — from 10 g sachets to 25 kg bulk.",
    Vignette: PackingVignette,
  },
  {
    step: "05",
    title: "Dispatch",
    body: "Foodservice, distribution and private-label orders out of Bangalore, across India and beyond.",
    Vignette: DispatchVignette,
  },
];

const CABLE =
  "M 100 7 C 150 36, 250 36, 300 7 C 350 36, 450 36, 500 7 C 550 36, 650 36, 700 7 C 750 36, 850 36, 900 7";

export default function ProcessLine() {
  return (
    <section
      id="facility"
      data-fx-process
      className="py-(--space-section) lg:flex lg:min-h-svh lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-6xl px-(--gutter)">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="type-h2 max-w-[22ch] text-ink">
            Walk the line, intake to dispatch.
          </h2>
          <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-soft">
            One dedicated facility on Mysore Road, Bangalore — laid out so
            nothing crosses paths that shouldn&apos;t.
          </p>
        </div>

        <ol className="relative mt-16 grid gap-11 lg:grid-cols-5 lg:gap-7">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 48"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-12 w-full lg:block"
          >
            <path className="process-path" d={CABLE} />
          </svg>
          <div
            aria-hidden="true"
            className="process-rail absolute bottom-2 left-[6px] top-2 w-[2px] lg:hidden"
          />

          {/* the pouch that travels the line (desktop scrub) */}
          <svg
            aria-hidden="true"
            className="travel-pouch hidden lg:block"
            viewBox="0 0 34 40"
          >
            <path
              d="M5 6 h24 v26 a5 5 0 0 1 -5 5 H10 a5 5 0 0 1 -5 -5 Z"
              fill="var(--bg)"
              stroke="var(--brand)"
              strokeWidth="2.5"
            />
            <path d="M5 12 h24" stroke="var(--brand)" strokeWidth="3" />
          </svg>

          {STATIONS.map(({ step, title, body, Vignette }) => (
            <li
              key={step}
              className="station relative pl-9 lg:pl-0 lg:pt-12 lg:text-center"
            >
              <span
                aria-hidden="true"
                className="station-dot absolute left-0 top-1 lg:left-1/2 lg:top-0 lg:-translate-x-1/2"
              />
              <Vignette />
              <p
                className="type-spec mt-3 text-[1.5rem] font-bold leading-none text-brand"
                style={{ fontStretch: "116%" }}
              >
                {step}
              </p>
              <h3 className="type-h3 mt-2.5 text-ink">{title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-soft lg:mx-auto lg:max-w-[24ch]">
                {body}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-14 text-[0.9375rem] text-soft lg:text-center">
          The facility is open to serious buyers —{" "}
          <a
            href="#enquiry"
            className="link-underline font-semibold text-brand"
          >
            book a visit by appointment
          </a>
          .
        </p>
      </div>
    </section>
  );
}
