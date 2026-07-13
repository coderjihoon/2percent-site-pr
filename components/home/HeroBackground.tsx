"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const heroImages = [
  "/main-hero-1.png",
  "/main-hero-2.png",
  "/main-hero-3.png",
  "/main-hero-4.png",
  "/main-hero-5.png",
] as const;

export default function HeroBackground() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = () => setReducedMotion(mediaQuery.matches);

    updateReducedMotion();
    mediaQuery.addEventListener("change", updateReducedMotion);

    return () => mediaQuery.removeEventListener("change", updateReducedMotion);
  }, []);

  useEffect(() => {
    if (leavingIndex === null) return;

    const timeout = window.setTimeout(() => setLeavingIndex(null), 1200);
    return () => window.clearTimeout(timeout);
  }, [leavingIndex]);

  function showNextImage() {
    if (reducedMotion) return;

    setLeavingIndex(activeIndex);
    setActiveIndex((index) => (index + 1) % heroImages.length);
  }

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {heroImages.map((image, index) => (
        <Image
          key={image}
          src={image}
          alt=""
          fill
          priority={index === 0}
          sizes="100vw"
          onAnimationEnd={
            index === activeIndex ? showNextImage : undefined
          }
          className={`hero-background-image object-cover object-center ${
            index === activeIndex
              ? "hero-background-image-active"
              : index === leavingIndex
                ? "hero-background-image-leaving"
                : "hero-background-image-idle"
          }`}
        />
      ))}
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.52)_0%,rgba(0,0,0,0.7)_52%,rgba(0,0,0,0.9)_100%)]"
      />
    </div>
  );
}
