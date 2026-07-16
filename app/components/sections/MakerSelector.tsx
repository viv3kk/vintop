"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";

/*
  Chapter 4: the visitor tells us what they make, and the page answers
  with the right products — then carries that choice into the enquiry
  form (via a "vintop:need" event EnquiryForm listens for).
*/

const MAKES = [
  {
    key: "Ice cream",
    need: "Softy / ice-cream premix",
    line: "A softy parlour runs on three Vintop SKUs.",
    picks: [
      ["Softee premix", "economical & premium grades, 20+ flavours"],
      ["Wonder 4", "stabiliser blend for high-fat ice creams, 40 g / L"],
      ["Ultra Gel", "the flagship thickening gel"],
    ],
  },
  {
    key: "Milkshake",
    need: "Beverage premixes",
    line: "Twelve flavours of milkshake premix, ready for your menu.",
    picks: [
      ["Milkshake premixes", "12 flavours, foodservice packs"],
      ["Rose Milk", "20 g to 200 ml milk, hot or cold"],
      ["Frappe blends", "vanilla base for blended drinks"],
    ],
  },
  {
    key: "Bakery",
    need: "Bakery premixes & improvers",
    line: "Egg-free cakes with water and oil — nothing else.",
    picks: [
      ["Top Bake cake premix", "vanilla, chocolate & sponge; 1 kg × 20"],
      ["Bread & cake improvers", "bromate and iodate free"],
      ["Cream powder", "replaces fresh whipped cream"],
    ],
  },
  {
    key: "Instant drinks",
    need: "Beverage premixes",
    line: "Add 20 grams to chilled water. That's the recipe.",
    picks: [
      ["Jaljeera", "500 g pouch · 100 g pouch · 20 g sachet"],
      ["Ice Tea premix", "ginger, lemon, peach, passion fruit"],
      ["Drinking Chocolate", "pure cocoa, hot or cold"],
    ],
  },
  {
    key: "Desserts",
    need: "Dessert & confectionery premixes",
    line: "Restaurant desserts in minutes, not hours.",
    picks: [
      ["Choco lava premix", "molten-centre cake in 15 minutes"],
      ["Custard powder", "classic, foodservice packs"],
      ["Jelly crystals", "vegetarian — VinJel range"],
    ],
  },
];

export default function MakerSelector() {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const make = MAKES[active];

  function choose(i: number) {
    if (i === active) return;
    setActive(i);
    window.dispatchEvent(
      new CustomEvent("vintop:need", { detail: MAKES[i].need }),
    );
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        panelRef.current,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" },
      );
    }
  }

  return (
    <section id="what-you-make" className="py-(--space-section)">
      <div className="mx-auto max-w-6xl px-(--gutter)">
        <h2 className="type-h2 max-w-[22ch] text-ink">
          What are you making?
        </h2>
        <p className="type-lead mt-4 max-w-[48ch] text-soft">
          Pick your product — we&apos;ll point at the premixes that make it,
          and pre-fill your enquiry to match.
        </p>

        <div
          role="group"
          aria-label="Choose what you make"
          className="mt-9 flex flex-wrap gap-3"
        >
          {MAKES.map((m, i) => (
            <button
              key={m.key}
              type="button"
              aria-pressed={i === active}
              onClick={() => choose(i)}
              className="maker-pill rounded-full border border-line px-5 py-2.5 text-[0.9375rem] font-semibold text-ink"
            >
              {m.key}
            </button>
          ))}
        </div>

        <div ref={panelRef} className="mt-10" aria-live="polite">
          <p className="type-h3 text-ink">{make.line}</p>
          <dl className="type-spec mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-3">
            {make.picks.map(([name, spec]) => (
              <div key={name} className="border-t border-line pt-4">
                <dt className="font-semibold text-ink">{name}</dt>
                <dd className="mt-1 text-[0.9375rem] leading-relaxed text-soft">
                  {spec}
                </dd>
              </div>
            ))}
          </dl>
          <a
            href="#enquiry"
            className="btn-magnetic mt-9 inline-block rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-on-brand"
          >
            Enquire about {make.key.toLowerCase()} premixes
          </a>
        </div>
      </div>
    </section>
  );
}
