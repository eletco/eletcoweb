import "./BrandMarquee.css";

const brands = [
  { name: "ABB", className: "brand-mark--abb" },
  { name: "SCHNEIDER ELECTRIC", className: "brand-mark--schneider" },
  { name: "hager", className: "brand-mark--hager" },
  { name: "FRATER", className: "brand-mark--frater" },
];

export function BrandMarquee() {
  return (
    <section className="brand-section" aria-labelledby="brand-heading">
      <div className="brand-heading">
        <p className="brand-kicker">Our range</p>
        <h2 id="brand-heading">Electrical Brands</h2>
      </div>
      <p className="brand-screen-reader-only">
        Featured electrical brands: ABB, Schneider Electric, Hager, and Frater.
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
                  {brand.name === "SCHNEIDER ELECTRIC" ? (
                    <>
                      <span>SCHNEIDER</span>
                      <small>ELECTRIC</small>
                    </>
                  ) : (
                    brand.name
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
