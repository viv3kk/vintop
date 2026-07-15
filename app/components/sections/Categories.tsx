import Image from "next/image";

export default function Categories() {
  return (
    <section id="products" className="py-(--space-section)">
      <div className="mx-auto max-w-6xl px-(--gutter)">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="type-h2 max-w-[26ch] text-ink">
            Every premix a food business needs.
          </h2>
          <p className="max-w-[36ch] text-[0.9375rem] leading-relaxed text-soft">
            Three ranges, one facility, one quality system. Ask for the full
            product list — these are the headliners.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Feature: Beverages & Ice Creams */}
          <article className="group relative overflow-hidden rounded-2xl">
            <Image
              data-fx-parallax
              src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=1400&q=80"
              alt="Strawberry softy cone — one of 20+ softy flavours made from Vintop premix"
              width={1100}
              height={1300}
              sizes="(min-width: 1024px) 55vw, 90vw"
              className="h-full min-h-105 w-full object-cover transition-transform duration-500 ease-(--ease-out-quart) group-hover:scale-[1.025]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-7 pt-20 text-white">
              <h3 className="type-h3">Beverages &amp; Ice Creams</h3>
              <p className="mt-2 max-w-[52ch] text-[0.9375rem] leading-relaxed text-white/90">
                Softee premix in 20+ flavours, rose milk, badam drink, jaljeera,
                ice tea, frappe blends, drinking chocolate, stabilisers and
                emulsifiers.
              </p>
              <a
                href="#enquiry"
                className="mt-4 inline-block text-[0.9375rem] font-semibold text-white underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                Ask about this range
              </a>
            </div>
          </article>

          <div className="grid gap-6">
            {/* Bakery */}
            <article className="view-rise group grid overflow-hidden rounded-2xl border border-line sm:grid-cols-[0.9fr_1.1fr]">
              <Image
                data-fx-parallax
                src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=80"
                alt="Frosted eggless cupcakes baked from Top Bake premix"
                width={640}
                height={640}
                sizes="(min-width: 640px) 20vw, 90vw"
                className="h-full min-h-44 w-full object-cover transition-transform duration-500 ease-(--ease-out-quart) group-hover:scale-[1.04]"
              />
              <div className="flex flex-col justify-center p-6">
                <h3 className="type-h3 text-ink">Bakery</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-soft">
                  Top Bake eggless cake premixes, bread and cake improvers —
                  bromate &amp; iodate free — cream powder, glazing gels,
                  liquid food colours.
                </p>
                <a
                  href="#enquiry"
                  className="mt-3 text-[0.9375rem] font-semibold text-brand underline decoration-2 underline-offset-4 hover:decoration-4"
                >
                  Ask about this range
                </a>
              </div>
            </article>

            {/* HoReCa */}
            <article className="view-rise group grid overflow-hidden rounded-2xl border border-line sm:grid-cols-[0.9fr_1.1fr]">
              <Image
                data-fx-parallax
                src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=800&q=80"
                alt="A hotel bakery counter stocked for morning service"
                width={640}
                height={640}
                sizes="(min-width: 640px) 20vw, 90vw"
                className="h-full min-h-44 w-full object-cover transition-transform duration-500 ease-(--ease-out-quart) group-hover:scale-[1.04]"
              />
              <div className="flex flex-col justify-center p-6">
                <h3 className="type-h3 text-ink">HoReCa</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-soft">
                  The beverage, ice-cream and bakery lines in foodservice packs
                  for hotels, restaurants and caterers — with technical support
                  after the sale.
                </p>
                <a
                  href="#enquiry"
                  className="mt-3 text-[0.9375rem] font-semibold text-brand underline decoration-2 underline-offset-4 hover:decoration-4"
                >
                  Ask about this range
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
