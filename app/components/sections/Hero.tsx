"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import SoftServeScene from "../SoftServeScene";

/*
  Chapter 1. The transformation IS the spec sheet: each beat of the
  animation is a line from the Softee dosage instructions. A buyer who
  watches the hero has already read the product spec.
*/

const STEPS = [
  { label: "5 L cold milk", detail: "below 5 °C" },
  { label: "+ 1 kg Softee premix", detail: "economical or premium grade" },
  { label: "Churn 8–10 minutes", detail: "any instant softy machine" },
  { label: "Serve", detail: "20+ flavours from one process" },
];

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
  const [step, setStep] = useState(-1);
  const [done, setDone] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);
  const armed = useRef(false);

  /* Hide the CTA only after mount and only when motion is allowed —
     no-JS and reduced-motion visitors always see it. */
  useEffect(() => {
    if (armed.current || done) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    armed.current = true;
    gsap.set(ctaRef.current, { autoAlpha: 0, y: 14 });
  }, [done]);

  useEffect(() => {
    if (!done) return;
    gsap.to(ctaRef.current, {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      delay: 0.15,
    });
  }, [done]);

  return (
    <div className="hero-stage hero-field">
      <section className="hero-content mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-x-12 gap-y-10 px-(--gutter) pb-[clamp(3.5rem,7vw,5rem)] pt-[clamp(2.5rem,6vw,4.5rem)] lg:grid-cols-[1.05fr_0.95fr]">
        <div>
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
          <p className="type-lead hero-rise-late mt-6 max-w-[46ch] text-soft">
            Premixes and instant blends for bakery, beverage, ice-cream and
            HoReCa businesses — manufactured in Bangalore on family
            foundations laid in the 1970s.
          </p>

          <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#enquiry"
              className="btn-magnetic rounded-full bg-brand px-7 py-4 text-base font-semibold text-on-brand"
            >
              Request a sample
            </a>
            <a
              href="tel:+918026750908"
              className="btn-magnetic rounded-full border border-line bg-bg/70 px-7 py-4 text-base font-semibold text-ink backdrop-blur-sm hover:border-brand hover:text-brand"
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

        <div className="relative">
          <SoftServeScene
            mode="sequence"
            onStep={setStep}
            onComplete={() => setDone(true)}
          />

          {/* The spec sheet as captions — the animation's script */}
          <ol className="spec-steps type-spec mt-2 grid gap-1.5">
            {STEPS.map((s, i) => {
              const stateClass = done
                ? "is-done"
                : i === step
                  ? "is-active"
                  : i < step
                    ? "is-done"
                    : "";
              return (
                <li key={s.label} className={`spec-step ${stateClass}`}>
                  <span aria-hidden="true" className="spec-step-dot" />
                  <span className="font-semibold">{s.label}</span>
                  <span className="text-soft"> — {s.detail}</span>
                </li>
              );
            })}
          </ol>

          {/* Continuity: the last sprinkle rides the scroll into Chapter 2 */}
          <span aria-hidden="true" data-continuity-dot className="continuity-dot" />
        </div>
      </section>
    </div>
  );
}
