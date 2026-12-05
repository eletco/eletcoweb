/* ================================================================== */
/*  ELETCO company profile — existing wireframe structure preserved    */
/*  Hero drawn on a 1008×406 grid mapped from the reference.          */
/* ================================================================== */

import "./page.css";
import { WireframeHeader } from "@/components/tem-one/Header";
import { HeroCarousel } from "@/components/tem-one/Hero";
import { BrandMarquee } from "@/components/tem-one/BrandMarquee";
import { AboutSection } from "@/components/tem-one/About";
import { ProductsSection } from "@/components/tem-one/Products";
import { ServicesSection } from "@/components/tem-one/Services";
import { WhyChooseUsSection } from "@/components/tem-one/WhyChooseUs";
import { ContactSection } from "@/components/tem-one/Contact";
import { Footer } from "@/components/tem-one/Footer";
import { TopButton } from "@/components/tem-one/shared";

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <main className="main-layout">
      <div className="main-wrapper">
        <WireframeHeader />

        <HeroCarousel />

        <AboutSection />
        <ProductsSection />
        <BrandMarquee />
        <ServicesSection />
        <WhyChooseUsSection />
        <ContactSection />
        <Footer />
        <TopButton />
      </div>
    </main>
  );
}

