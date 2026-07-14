import EnquiryForm from "../EnquiryForm";

const WHATSAPP_TEXT = encodeURIComponent(
  "Hello Vintop — I'd like to enquire about your premixes.",
);

export default function Enquiry() {
  return (
    <section id="enquiry" className="border-t border-line bg-surface py-(--space-section)">
      <div
        id="contact"
        className="mx-auto grid max-w-6xl gap-12 px-(--gutter) lg:grid-cols-[0.9fr_1.1fr] lg:gap-20"
      >
        <div>
          <h2 className="type-h2 text-ink">
            Tell us what you&apos;re making.
          </h2>
          <p className="type-lead mt-5 max-w-[46ch] text-soft">
            Samples, price lists, private-label conversations — one message
            and the right person calls you back.
          </p>

          <ul className="mt-9 space-y-4">
            <li>
              <a
                href="tel:+918026750908"
                className="group flex items-baseline gap-3 text-ink"
              >
                <span className="type-caps w-24 shrink-0 text-soft">Call</span>
                <span className="type-spec text-lg font-semibold group-hover:text-brand">
                  080-2675 0908
                </span>
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/919538893156?text=${WHATSAPP_TEXT}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-baseline gap-3 text-ink"
              >
                <span className="type-caps w-24 shrink-0 text-soft">
                  WhatsApp
                </span>
                <span className="type-spec text-lg font-semibold group-hover:text-brand">
                  +91 95388 93156
                </span>
              </a>
            </li>
            <li>
              <a
                href="mailto:sales@vintop.co.in"
                className="group flex items-baseline gap-3 text-ink"
              >
                <span className="type-caps w-24 shrink-0 text-soft">Email</span>
                <span className="text-lg font-semibold group-hover:text-brand">
                  sales@vintop.co.in
                </span>
              </a>
            </li>
          </ul>

          <p className="mt-9 max-w-[44ch] text-[0.875rem] leading-relaxed text-soft">
            Mysore Road, Bangalore — visits to the facility are welcome by
            appointment.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-bg p-6 sm:p-8">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
