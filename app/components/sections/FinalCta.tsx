import SoftServeScene from "../SoftServeScene";

/*
  The close: the finished product, idling. Emotion, then the ask.
*/

export default function FinalCta() {
  return (
    <section className="relative -mb-px bg-brand-deep py-(--space-section) text-on-brand">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-(--gutter) lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="type-h2 max-w-[18ch]">
            Let&apos;s build your next bestseller.
          </h2>
          <p className="type-lead mt-5 max-w-[46ch] text-on-brand-soft">
            From a single parlour&apos;s softy counter to a private-label
            launch — it starts with one sample.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#enquiry"
              className="btn-magnetic rounded-full bg-bg px-7 py-4 text-base font-semibold text-ink"
            >
              Request a sample
            </a>
            <a
              href="mailto:sales@vintop.co.in"
              className="btn-magnetic rounded-full border border-line-on-brand px-7 py-4 text-base font-semibold text-on-brand hover:border-on-brand"
            >
              Contact sales
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm">
          <SoftServeScene mode="idle" />
        </div>
      </div>
    </section>
  );
}
