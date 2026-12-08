import { SectionTitle } from "./shared";
import { ScrollReveal } from "./ScrollReveal";
import "./Products.css";

const businessProducts = [
  {
    title: "Electrical Switchgear",
    description: "Switchgear, distribution boards, MCB, MCCB, RCCB, RCBO, contactors, relays, and accessories.",
    image: "/assets/service-switchgear.webp",
    icon: (
      <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" width="28" height="28">
        <rect x="5" y="2.75" width="14" height="18.5" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m-6 5h6m-6 5h6" />
        <circle cx="7.5" cy="7" r=".6" fill="currentColor" />
      </svg>
    )
  },
  {
    title: "Power Tools",
    description: "Cordless and electric tools, drills, grinders, saws, hand tools, and dependable accessories.",
    image: "/assets/eletco-power-tools.webp",
    icon: (
      <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" width="28" height="28">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10l2 2h4.5v5H15l-2 2H9.5v4H6v-4H3V8zm16.5 3h2v3h-2M7 8V5h5v3" />
      </svg>
    )
  },
  {
    title: "Building Materials",
    description: "Electrical conduits, trunking, cable management, PVC pipes, fittings, fixings, and anchors.",
    image: "/assets/service-building-materials.webp",
    icon: (
      <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" width="28" height="28">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v18m7-18v18m7-18v18M3 7h4m3 0h4m3 0h4M3 17h4m3 0h4m3 0h4" />
      </svg>
    )
  },
  {
    title: "Lighting Solutions",
    description: "LED, industrial, outdoor, flood, and emergency lighting for commercial and industrial spaces.",
    image: "/assets/service-lighting.webp",
    icon: (
      <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" width="28" height="28">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 18h6m-5 3h4m-5-6.1a6 6 0 118 0c-1 .8-1.5 1.8-1.5 3.1h-4c0-1.3-.5-2.3-1.5-3.1z" />
      </svg>
    )
  },
  {
    title: "Hardware & Safety",
    description: "Fasteners, locks, hinges, PPE, safety shoes, gloves, helmets, and safety signage.",
    image: "/assets/eletco-safety-hardware.webp",
    icon: (
      <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" width="28" height="28">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 3v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 12l2.2 2.2 4.8-4.8" />
      </svg>
    )
  },
  {
    title: "Industrial Items",
    description: "Industrial sockets and plugs, control panels, switchgear, and automation products.",
    image: "/assets/service-controls.webp",
    icon: (
      <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" width="28" height="28">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 8V4m8 4V4M6 8h12v3a6 6 0 01-12 0V8zm6 9v4m-3 0h6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 10l2-1v4" />
      </svg>
    )
  }
];

export function ProductsSection() {
  return (
    <section id="products" className="products-section">
      <div className="products-container">
        <ScrollReveal variant="fade-up" duration="slow">
          <div className="products-header">
            <SectionTitle>Our Products</SectionTitle>
            <p className="products-subtitle">
              Everything you need under one roof, from electrical switchgear and tools to lighting, safety, and industrial products.
            </p>
          </div>
        </ScrollReveal>

        <div className="products-layout">
          <div className="products-list">
            {businessProducts.map((product, index) => (
              <div key={index} className="product-card">
                <div className="product-icon">{product.icon}</div>
                <img className="product-card-image" src={product.image} alt={`${product.title} products`} loading="lazy" />
                <div className="product-info">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
