const SPECS = [
  {
    name: "Softee Ice-Cream Premix",
    claim: "The one that started it all — India's first, 2001.",
    rows: [
      [
        "Description",
        "Soft, less dense premix for instant softy machines; economical and premium grades, 20+ flavours.",
      ],
      [
        "Dosage",
        "Mix 1 kg premix with 5 L cold milk (<5 °C). Churn 8–10 minutes.",
      ],
      ["Packing", "1 kg pouch × 20 · 25 kg bulk"],
    ],
  },
  {
    name: "Ice Tea Premix",
    claim: "Ready-to-mix, in Ginger, Lemon, Peach and Passion Fruit.",
    rows: [
      [
        "Description",
        "Instant beverage premix with added natural flavours; serves hot or chilled.",
      ],
      ["Dosage", "Add 20 g to 200 ml chilled water."],
      ["Packing", "500 g pouch · 20 g sachet"],
    ],
  },
];

export default function SpecSpotlight() {
  return (
    <section className="relative -mt-9 rounded-t-[2.5rem] bg-brand-deep py-(--space-section) text-on-brand sm:rounded-t-[3.5rem]">
      <div className="mx-auto max-w-6xl px-(--gutter)">
        <h2 className="type-h2 max-w-[22ch]">Straight from the spec sheet.</h2>
        <p className="type-lead mt-4 max-w-[56ch] text-on-brand-soft">
          Buyers don&apos;t need adjectives, they need dosages. Every Vintop
          product ships with the same three lines; here are two of them.
        </p>

        <div className="mt-14 grid gap-x-14 gap-y-12 lg:grid-cols-2">
          {SPECS.map((product) => (
            <article key={product.name}>
              <h3 className="type-h3">{product.name}</h3>
              <p className="mt-1.5 text-[0.9375rem] text-on-brand-soft">
                {product.claim}
              </p>
              <dl className="type-spec mt-6">
                {product.rows.map(([term, detail]) => (
                  <div
                    key={term}
                    className="view-rise grid gap-1 border-t border-line-on-brand py-3.5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
                  >
                    <dt className="type-caps pt-0.5 text-on-brand-soft">
                      {term}
                    </dt>
                    <dd className="text-[0.9375rem] leading-relaxed">
                      {detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <p className="mt-12 text-[0.9375rem] text-on-brand-soft">
          Full specifications for all 40+ products available on request —{" "}
          <a
            href="#enquiry"
            className="font-semibold text-on-brand underline decoration-2 underline-offset-4 hover:decoration-4"
          >
            ask for the product list
          </a>
          .
        </p>
      </div>
    </section>
  );
}
