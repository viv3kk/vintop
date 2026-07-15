const STATIONS = [
  {
    step: "01",
    title: "Sourcing",
    body: "Raw materials sourced primarily within India — the Make-in-India commitment, applied to inputs first.",
  },
  {
    step: "02",
    title: "Blending",
    body: "Various-capacity blenders and mixers for powder and liquid lines, in zones demarcated against cross-contamination.",
  },
  {
    step: "03",
    title: "QA & application lab",
    body: "Every batch through the in-house laboratory; every recipe standardised under FSSAI before release.",
  },
  {
    step: "04",
    title: "Packing",
    body: "Automated weigh-fillers and high-speed FFS machines — from 10 g sachets to 25 kg bulk.",
  },
  {
    step: "05",
    title: "Dispatch",
    body: "Foodservice, distribution and private-label orders out of Bangalore, across India and beyond.",
  },
];

/* Cable path: rests on each station dot, sags between — one draped line
   across the plant. Dots sit at x = 100/300/500/700/900, y = 7. */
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

          {STATIONS.map((station) => (
            <li key={station.step} className="station relative pl-9 lg:pl-0 lg:pt-12 lg:text-center">
              <span
                aria-hidden="true"
                className="station-dot absolute left-0 top-1 lg:left-1/2 lg:top-0 lg:-translate-x-1/2"
              />
              <p
                className="type-spec text-[1.75rem] font-bold leading-none text-brand"
                style={{ fontStretch: "116%" }}
              >
                {station.step}
              </p>
              <h3 className="type-h3 mt-3 text-ink">{station.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-soft lg:mx-auto lg:max-w-[24ch]">
                {station.body}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-14 text-[0.9375rem] text-soft lg:text-center">
          The facility is open to serious buyers —{" "}
          <a
            href="#enquiry"
            className="font-semibold text-brand underline decoration-2 underline-offset-4 hover:decoration-4"
          >
            book a visit by appointment
          </a>
          .
        </p>
      </div>
    </section>
  );
}
