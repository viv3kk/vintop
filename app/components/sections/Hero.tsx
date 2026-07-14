import Image from "next/image";

const FACTS = [
  "Since 2001",
  "20+ softy flavours",
  "FSSAI standardised",
  "40+ products",
];

function MaskedWords({
  words,
  from,
  className,
}: {
  words: string[];
  from: number;
  className?: string;
}) {
  return (
    <>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="mask-word">
            <span
              className={className}
              style={{ "--i": from + index } as React.CSSProperties}
            >
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  return (
    <div className="hero-field">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-(--gutter) pb-(--space-section) pt-[clamp(3rem,7vw,5.5rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <h1 className="type-display text-ink">
            <MaskedWords words={["The", "company", "that", "brought"]} from={0} />
            <span className="brand-underline">
              <MaskedWords
                words={["softy", "premix"]}
                from={4}
                className="text-brand"
              />
            </span>{" "}
            <MaskedWords words={["to", "India."]} from={6} />
          </h1>
          <p className="type-lead hero-rise-late mt-6 max-w-[52ch] text-soft">
            Premixes and instant blends for bakery, beverage, ice-cream and
            HoReCa businesses — manufactured in Bangalore on family foundations
            laid in the 1970s.
          </p>

          <div className="hero-rise-late mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#enquiry"
              className="rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-on-brand transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
            >
              Request a sample
            </a>
            <a
              href="tel:+918026750908"
              className="rounded-full border border-line px-6 py-3.5 text-base font-semibold text-ink transition-colors duration-150 hover:border-brand hover:text-brand"
            >
              Call 080-2675 0908
            </a>
          </div>

          <ul className="hero-fade mt-10 flex flex-wrap gap-x-2.5 gap-y-1 text-[0.9375rem] font-medium text-soft">
            {FACTS.map((fact, index) => (
              <li key={fact} className="flex items-center gap-2.5">
                {index > 0 && (
                  <span aria-hidden="true" className="text-brand">
                    ·
                  </span>
                )}
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative pb-10 pr-3.5 sm:pr-5">
          <div
            aria-hidden="true"
            className="absolute inset-y-6 -right-0.5 left-6 rounded-2xl bg-brand/12"
          />
          <div className="hero-media relative">
            <div className="only-daylight">
              <Image
                src="https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=1200&q=80"
                alt="Scoops of vanilla softy in a sprinkle-coated bowl, made from a single premix"
                width={900}
                height={1150}
                preload
                sizes="(min-width: 1024px) 42vw, 90vw"
                className="aspect-[4/5] w-full rounded-2xl object-cover lg:aspect-[3.4/4]"
              />
            </div>
            <div className="only-factory">
              <Image
                src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=80"
                alt="Raspberry cream layer cake built on an eggless premix, low light"
                width={900}
                height={1150}
                loading="eager"
                sizes="(min-width: 1024px) 42vw, 90vw"
                className="aspect-[4/5] w-full rounded-2xl object-cover lg:aspect-[3.4/4]"
              />
            </div>
          </div>

          <div className="hero-chip type-spec absolute bottom-0 left-0 rounded-xl border border-line bg-bg px-4.5 py-3.5 shadow-lg shadow-black/10 sm:left-[-0.75rem]">
            <p className="type-caps text-soft">Softee spec</p>
            <p className="mt-1.5 text-[0.9375rem] font-semibold text-ink">
              1 kg premix + 5 L cold milk
            </p>
            <p className="mt-0.5 text-[0.875rem] text-soft">
              churn 8–10 min · 20+ flavours
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
