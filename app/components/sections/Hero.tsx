import PowderScene from "../PowderScene";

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
    <div className="hero-stage hero-field">
      <PowderScene />
      <section className="hero-content mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-(--gutter) pb-[clamp(4rem,8vw,6rem)] pt-[clamp(3rem,7vw,5rem)]">
        <h1 className="type-display max-w-[16ch] text-ink">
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
        <p className="type-lead hero-rise-late mt-7 max-w-[46ch] text-soft">
          Premixes and instant blends for bakery, beverage, ice-cream and
          HoReCa businesses — manufactured in Bangalore on family foundations
          laid in the 1970s.
        </p>

        <div className="hero-rise-late mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#enquiry"
            className="rounded-full bg-brand px-7 py-4 text-base font-semibold text-on-brand transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
          >
            Request a sample
          </a>
          <a
            href="tel:+918026750908"
            className="rounded-full border border-line bg-bg/70 px-7 py-4 text-base font-semibold text-ink backdrop-blur-sm transition-colors duration-150 hover:border-brand hover:text-brand"
          >
            Call 080-2675 0908
          </a>
        </div>

        <ul className="hero-fade mt-11 flex flex-wrap gap-x-2.5 gap-y-1 text-[0.9375rem] font-medium text-soft">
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

        <div className="hero-chip type-spec mt-12 self-start rounded-xl border border-line bg-bg/85 px-5 py-4 shadow-lg shadow-black/10 backdrop-blur-sm lg:absolute lg:bottom-[clamp(3rem,9vh,6rem)] lg:right-(--gutter) lg:mt-0 lg:self-auto">
          <p className="type-caps text-soft">Softee spec</p>
          <p className="mt-1.5 text-[0.9375rem] font-semibold text-ink">
            1 kg premix + 5 L cold milk
          </p>
          <p className="mt-0.5 text-[0.875rem] text-soft">
            churn 8–10 min · 20+ flavours
          </p>
        </div>
      </section>
    </div>
  );
}
