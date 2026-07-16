/*
  Chapter 6: private label, shown not told. A blank pouch gains a brand,
  fills with product, and passes QA — scrubbed as the section enters.
*/

const TERMS: Array<{
  figure: string;
  count?: number;
  suffix?: string;
  detail: string;
}> = [
  {
    figure: "30%",
    count: 30,
    suffix: "%",
    detail: "of production capacity reserved for private-label job work",
  },
  {
    figure: "10–30 g",
    detail: "high-speed FFS sachet lines, your formulation or ours",
  },
  {
    figure: "Low MOQ",
    detail: "startup-friendly minimums and transparent conversion charges",
  },
  {
    figure: "NDA first",
    detail: "signed before any project conversation begins",
  },
];

const STAR_PRODUCTS =
  "Jaljeera · Vanilla Frappe · Drinking Chocolate · Kesar Badam · Custard Powder · Slush · Rose Milk · Ice Tea · Milkshake premixes (12 flavours) · Cake Premix Concentrate · Bread Improver · Glaze Gel · Jelly Crystals";

export default function ContractMfg() {
  return (
    <section
      id="contract-manufacturing"
      data-fx-contract
      className="py-(--space-section)"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-(--gutter) lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="type-h2 text-ink">
            You build the brand.
            <br />
            We manufacture it.
          </h2>
          <p className="type-lead mt-5 text-soft">
            MNCs and new-age food startups launch products on Vintop&apos;s
            lines — a reputation spread by word of mouth, not advertising.
            Bring your formulation, or license one of ours.
          </p>

          {/* the package transformation */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 130"
            className="pkg mt-10 w-36 text-brand"
          >
            <path
              d="M20 14 h80 v92 a12 12 0 0 1 -12 12 H32 a12 12 0 0 1 -12 -12 Z"
              fill="var(--surface)"
              stroke="currentColor"
              strokeWidth="3"
            />
            {/* fill level rises */}
            <clipPath id="pkg-clip">
              <path d="M23 17 h74 v86 a9 9 0 0 1 -9 9 H32 a9 9 0 0 1 -9 -9 Z" />
            </clipPath>
            <g clipPath="url(#pkg-clip)">
              <rect
                className="pkg-fill-rect"
                x="23"
                y="52"
                width="74"
                height="60"
                fill="color-mix(in oklab, var(--brand) 42%, var(--surface))"
              />
            </g>
            <path d="M20 26 h80" stroke="currentColor" strokeWidth="3" />
            {/* your label */}
            <g className="pkg-label">
              <rect
                x="34"
                y="42"
                width="52"
                height="26"
                rx="4"
                fill="var(--bg)"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <text
                x="60"
                y="59"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="var(--ink)"
              >
                YOUR BRAND
              </text>
            </g>
            {/* QA pass */}
            <g className="pkg-check" stroke="currentColor" strokeWidth="3" fill="none">
              <circle cx="96" cy="104" r="13" fill="var(--bg)" />
              <path d="M89 104 l5 5 l9 -10" />
            </g>
          </svg>

          <a
            href="#enquiry"
            className="btn-magnetic mt-8 inline-block rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-on-brand"
          >
            Discuss your product
          </a>
        </div>

        <div>
          <ul className="type-spec grid gap-x-8 sm:grid-cols-2">
            {TERMS.map((term) => (
              <li key={term.figure} className="view-rise border-t border-line py-5">
                <p
                  className="text-[2.25rem] font-bold leading-none text-brand"
                  style={{ fontStretch: "116%" }}
                >
                  {term.count ? (
                    <span data-count-to={term.count} data-count-suffix={term.suffix}>
                      {term.figure}
                    </span>
                  ) : (
                    term.figure
                  )}
                </p>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-soft">
                  {term.detail}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-line pt-5 text-[0.875rem] leading-relaxed text-soft">
            <span className="font-semibold text-ink">
              Ready for your label:{" "}
            </span>
            {STAR_PRODUCTS}
          </p>
        </div>
      </div>
    </section>
  );
}
