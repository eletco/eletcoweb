import "./BrandMarquee.css";

const brands = [
  { name: "ABB", className: "brand-mark--abb" },
  { name: "Schneider Electric", className: "brand-mark--schneider" },
  { name: "EATON", className: "brand-mark--eaton" },
  { name: "PCE", className: "brand-mark--pce" },
  { name: "ANDELI", className: "brand-mark--andeli" },
  { name: "GEWISS", className: "brand-mark--gewiss" },
  { name: "hager", className: "brand-mark--hager" },
  { name: "legrand", className: "brand-mark--legrand" },
  { name: "CHINT", className: "brand-mark--chint" },
  { name: "RR", className: "brand-mark--rr" },
  { name: "Great White", className: "brand-mark--great-white" },
  { name: "SOCOMEC", className: "brand-mark--socomec" },
  { name: "C&S", className: "brand-mark--cs" },
];

export function BrandMarquee() {
  return (
    <section className="brand-section" aria-labelledby="brand-heading">
      <div className="brand-heading">
        <p className="brand-kicker">Our range</p>
        <h2 id="brand-heading">Electrical Brands</h2>
      </div>
      <p className="brand-screen-reader-only">
        Electrical brands: ABB, Schneider Electric, Eaton, PCE, Andeli, Gewiss,
        Hager, Legrand, Chint, RR, Great White, Socomec, and C and S.
      </p>
      <div className="brand-marquee" aria-hidden="true">
        <div className="brand-track">
          {[0, 1, 2].map((copy) => (
            <div className="brand-set" key={copy}>
              {brands.map((brand) => (
                <span
                  className={`brand-mark ${brand.className}`}
                  key={brand.name}
                >
                  {brand.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
