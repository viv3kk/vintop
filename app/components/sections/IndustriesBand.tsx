const INDUSTRIES = [
  "Bread",
  "Bakery",
  "Beverages",
  "Soft Drink & Juice",
  "Ice Cream",
  "Sweets & Namkeen",
  "HoReCa",
  "Snack Foods",
  "Nutraceutical",
  "Confectionery",
  "Cookies",
  "Biscuits",
];

function TrackItems({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {INDUSTRIES.map((industry) => (
        <li
          key={industry}
          className="flex shrink-0 items-center gap-6 pr-6 text-[0.9375rem] font-semibold uppercase tracking-[0.08em] text-on-brand-soft"
        >
          {industry}
          <span aria-hidden="true" className="text-on-brand">
            ·
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function IndustriesBand() {
  return (
    <section aria-label="Industries served" className="overflow-hidden bg-brand-deep py-5">
      <div
        data-fx-marquee
        className="marquee-track flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2 motion-reduce:px-(--gutter)"
      >
        <TrackItems />
        <TrackItems hidden />
      </div>
    </section>
  );
}
