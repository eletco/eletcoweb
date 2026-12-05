"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import "./Hero.css";

const heroSlides = [
  {
    src: "/assets/eletco-hero-switchgear.webp",
    alt: "Electrical switchgear panels in a modern industrial facility",
  },
  {
    src: "/assets/eletco-hero-construction.webp",
    alt: "Electrical distribution and cable installation at a construction site",
  },
  {
    src: "/assets/eletco-hero-showroom.webp",
    alt: "Lighting, cable and electrical supplies in an organized warehouse",
  },
];

export function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [isPointerInside, setIsPointerInside] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const isPaused = isPausedByUser || isPointerInside || isFocused;

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    return () =>
      motionPreference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const showSlide = (index: number) => {
    setActiveSlide((index + heroSlides.length) % heroSlides.length);
  };

  return (
    <section
      id="hero"
      className="hero-section"
      aria-label="ELETCO electrical solutions"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPointerInside(true)}
      onMouseLeave={() => setIsPointerInside(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
    >
      <div className="hero-slides-viewport" aria-live="off">
        <div
          className="hero-track"
          style={{
            transform: `translateX(-${(activeSlide * 100) / heroSlides.length}%)`,
          }}
        >
          {heroSlides.map((slide, index) => (
            <div
              className="hero-slide"
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${heroSlides.length}`}
              aria-hidden={activeSlide !== index}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="hero-image"
              />
            </div>
          ))}
        </div>
        <div className="hero-shade" aria-hidden="true" />
      </div>

      <div className="hero-content">
        <p className="hero-kicker">Powering your world</p>
        <h1 className="hero-title">
          <span>ELETCO ELECTRICAL</span>
          <span>SWITCHGEAR TRADING LLC</span>
        </h1>
        <span className="hero-rule" aria-hidden="true" />
        <p className="hero-meta">Quality <span>|</span> Reliability <span>|</span> Solutions</p>
        <p className="hero-description">
          Electrical and industrial solutions across the UAE
        </p>
      </div>

      <div className="hero-controls" aria-label="Hero slideshow controls">
        <button
          className="hero-control-button"
          type="button"
          aria-label="Previous image"
          onClick={() => showSlide(activeSlide - 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <div className="hero-dots" aria-label="Choose a slide">
          {heroSlides.map((slide, index) => (
            <button
              className={`hero-dot${activeSlide === index ? " is-active" : ""}`}
              key={slide.src}
              type="button"
              aria-label={`Show image ${index + 1}`}
              aria-pressed={activeSlide === index}
              onClick={() => showSlide(index)}
            />
          ))}
        </div>
        <button
          className="hero-control-button"
          type="button"
          aria-label="Next image"
          onClick={() => showSlide(activeSlide + 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
        <button
          className="hero-control-button hero-pause-button"
          type="button"
          aria-label={isPausedByUser ? "Play slideshow" : "Pause slideshow"}
          aria-pressed={isPausedByUser}
          onClick={() => setIsPausedByUser((paused) => !paused)}
        >
          {isPausedByUser ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m8 5 11 7-11 7z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5v14M15 5v14" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
