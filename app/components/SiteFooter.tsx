export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-(--gutter) py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <p className="text-lg font-bold text-ink" style={{ fontFamily: "var(--font-archivo)", fontStretch: "122%" }}>
              VINTOP PRODUCTS PVT. LTD.
            </p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-soft">
              Food ingredients, premixes and instant powder blends. Family-run
              since the 1970s; premix operations since 2001. All products
              standardised under FSSAI.
            </p>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
            <div>
              <p className="type-caps text-soft">Visit</p>
              <address className="mt-3 text-[0.9375rem] not-italic leading-relaxed text-ink">
                14/7 #2 K.H. Ranganatha Colony
                <br />
                Mysore Road, Bangalore 560026
                <br />
                Karnataka, India
              </address>
            </div>
            <div>
              <p className="type-caps text-soft">Talk to us</p>
              <ul className="mt-3 space-y-1.5 text-[0.9375rem] text-ink">
                <li>
                  <a href="tel:+918026750908" className="hover:text-brand">
                    080-2675 0908
                  </a>
                </li>
                <li>
                  <a href="tel:+919538893156" className="hover:text-brand">
                    +91 95388 93156 / 57
                  </a>
                </li>
                <li>
                  <a href="mailto:sales@vintop.co.in" className="hover:text-brand">
                    sales@vintop.co.in
                  </a>
                </li>
                <li>
                  <a href="mailto:info@vintop.co.in" className="hover:text-brand">
                    info@vintop.co.in
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-[0.8125rem] text-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vintop Products Pvt. Ltd., Bangalore.</p>
          <p>Pioneers of Softy ice-cream premix in India, 2001.</p>
        </div>
      </div>
    </footer>
  );
}
