const TERMS = [
  {
    figure: "30%",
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
    <section id="contract-manufacturing" className="py-(--space-section)">
      <div className="mx-auto grid max-w-6xl gap-12 px-(--gutter) lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="type-h2 text-ink">
            The manufacturer behind the brands.
          </h2>
          <p className="type-lead mt-5 text-soft">
            MNCs and new-age food startups launch products on Vintop&apos;s
            lines — a reputation spread by word of mouth, not advertising.
            Bring your formulation, or license one of ours.
          </p>
          <a
            href="#enquiry"
            className="mt-8 inline-block rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-on-brand transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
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
                  {term.figure}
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
