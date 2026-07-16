import Image from "next/image";

/*
  Chapter 3: the ranges ride a conveyor. The belt line runs over the cards,
  the cards drift with scroll (ScrollFX), and hovering/focusing a card
  discloses the actual product list — products emerging from the line.
*/

const RANGES = [
  {
    title: "Beverages & Ice Creams",
    blurb: "The range that started with India's first softy premix in 2001.",
    products: [
      "Softee premix — 20+ flavours",
      "Rose Milk · Badam drink",
      "Jaljeera · Ice Tea (4 flavours)",
      "Frappe blends · Drinking Chocolate",
      "Wonder 4 stabiliser · Ultra Gel",
    ],
    img: {
      src: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=900&q=80",
      alt: "Strawberry softy cone — one of 20+ softy flavours made from Vintop premix",
    },
  },
  {
    title: "Bakery",
    blurb: "Improvers and premixes, bromate & iodate free.",
    products: [
      "Top Bake eggless cake premix",
      "Bread & cake improvers",
      "Cream powder · Glazing gels",
      "Liquid food colours",
      "Choco lava premix",
    ],
    img: {
      src: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80",
      alt: "Frosted eggless cupcakes baked from Top Bake premix",
    },
  },
  {
    title: "HoReCa",
    blurb: "Foodservice packs, with technical support after the sale.",
    products: [
      "Beverage & ice-cream lines in bulk",
      "Bakery lines in foodservice packs",
      "Application support on call",
    ],
    img: {
      src: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=900&q=80",
      alt: "A hotel bakery counter stocked for morning service",
    },
  },
];

export default function Categories() {
  return (
    <section id="products" className="overflow-x-clip py-(--space-section)">
      <div className="mx-auto max-w-6xl px-(--gutter)">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="type-h2 max-w-[26ch] text-ink">
            Every premix a food business needs.
          </h2>
          <p className="max-w-[36ch] text-[0.9375rem] leading-relaxed text-soft">
            Three ranges, one facility, one quality system. Hover a range to
            see what comes off the line.
          </p>
        </div>

        {/* the conveyor */}
        <div aria-hidden="true" className="belt-line mt-12" data-fx-belt />

        <ul className="mt-8 grid gap-6 md:grid-cols-3" data-fx-conveyor>
          {RANGES.map((range) => (
            <li key={range.title}>
              <article className="cat-card group overflow-hidden rounded-2xl border border-line bg-bg">
                <div className="overflow-hidden">
                  <Image
                    data-fx-parallax
                    src={range.img.src}
                    alt={range.img.alt}
                    width={640}
                    height={480}
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="type-h3 text-ink">{range.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-soft">
                    {range.blurb}
                  </p>
                  <div className="cat-products">
                    <div>
                      <ul className="type-spec mt-4 space-y-1.5 border-t border-line pt-4 text-[0.9375rem] text-ink">
                        {range.products.map((p) => (
                          <li key={p} className="flex gap-2.5">
                            <span aria-hidden="true" className="text-brand">
                              ·
                            </span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <a
                    href="#enquiry"
                    className="link-underline mt-4 inline-block text-[0.9375rem] font-semibold text-brand"
                  >
                    Ask about this range
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
