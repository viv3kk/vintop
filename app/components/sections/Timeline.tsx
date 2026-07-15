const CHAPTERS = [
  {
    year: "1970s",
    title: "Family roots in food",
    body: "The Rao family begins trading food essences and ingredients — the foundations of Viveka Essence Mart across South India.",
  },
  {
    year: "2001",
    title: "Vintop is born — and so is Indian softy premix",
    body: "Vintop starts as Viveka's captive manufacturing unit and launches India's first softy ice-cream premix the same year.",
  },
  {
    year: "2010s",
    title: "The manufacturer behind the brands",
    body: "MNCs and food startups bring their blends to Vintop's Bangalore facility; contract manufacturing grows by word of mouth.",
  },
  {
    year: "Today",
    title: "Still the only one doing both",
    body: "The only Indian manufacturer offering economical and premium softy premix — now in 20+ flavours, alongside 40+ products.",
  },
];

export default function Timeline() {
  return (
    <section
      id="heritage"
      data-fx-timeline
      className="bg-surface py-(--space-section)"
    >
      <div className="mx-auto max-w-6xl px-(--gutter)">
        <h2 className="type-h2 max-w-[24ch] text-ink">
          Fifty years in food. First in softy.
        </h2>

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {CHAPTERS.map((chapter) => (
            <li
              key={chapter.year}
              className="chapter view-rise border-t-2 border-brand pt-5"
            >
              <p
                className="type-spec text-[2rem] font-bold leading-none text-brand"
                style={{ fontStretch: "116%" }}
              >
                {chapter.year}
              </p>
              <h3 className="type-h3 mt-4 text-ink">{chapter.title}</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-soft">
                {chapter.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
