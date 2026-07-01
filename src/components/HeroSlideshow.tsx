"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { heroSlides, SLIDE_FADE_MS, SLIDE_INTERVAL_MS } from "@/lib/hero-slides";

export function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  const goTo = useCallback((index: number) => {
    setCurrent(index);
  }, []);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;

    const interval = setInterval(next, SLIDE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [paused, reduceMotion, next]);

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-hidden
    >
      {heroSlides.map((slide, index) => {
        const isActive = index === current;

        return (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity ease-in-out"
            style={{
              opacity: isActive ? 1 : 0,
              transitionDuration: `${SLIDE_FADE_MS}ms`,
            }}
          >
            <div
              className={`absolute inset-0 ${
                isActive && !reduceMotion ? "animate-hero-ken-burns" : ""
              }`}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                priority={index === 0}
                className={`object-cover ${slide.position} ${slide.scale ?? ""}`}
                sizes="100vw"
              />
            </div>
          </div>
        );
      })}

      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2 md:bottom-8 md:right-10">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show ${slide.label}`}
            aria-current={index === current ? "true" : undefined}
            onClick={() => goTo(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current
                ? "w-8 bg-white"
                : "w-2 bg-white/45 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
