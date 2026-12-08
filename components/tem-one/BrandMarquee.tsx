import "./BrandMarquee.css";
import Image from "next/image";

const brands = [
  { name: "ABB", logo: "/assets/brand-logos/abb.svg" },
  {
    name: "Schneider Electric",
    logo: "/assets/brand-logos/schneider-electric-banner.png",
  },
  { name: "EATON", logo: "/assets/brand-logos/eaton.svg" },
  { name: "PCE", logo: "/assets/brand-logos/pce.svg" },
  { name: "ANDELI", logo: "/assets/brand-logos/andeli.png" },
  { name: "GEWISS", logo: "/assets/brand-logos/gewiss.png" },
  { name: "hager", logo: "/assets/brand-logos/hager.svg" },
  { name: "legrand", logo: "/assets/brand-logos/legrand.png" },
  { name: "CHINT", logo: "/assets/brand-logos/chint.png" },
  { name: "RR", logo: "/assets/brand-logos/rr-kabel.svg" },
  { name: "Great White", logo: "/assets/brand-logos/great-white.png" },
  { name: "SOCOMEC", logo: "/assets/brand-logos/socomec.svg" },
  { name: "C&S", logo: "/assets/brand-logos/c-and-s.png" },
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
                <span className="brand-mark" key={brand.name}>
                  <Image
                    src={brand.logo}
                    alt=""
                    width={352}
                    height={144}
                    sizes="(max-width: 640px) 144px, 176px"
                    className="brand-logo"
                    loading="eager"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
