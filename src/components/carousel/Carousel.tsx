
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { slides } from "../../constant/Carousel-Data";

const SLIDE_DURATION = 10000;

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);

    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;

      const percentage = Math.min(
        (elapsed / SLIDE_DURATION) * 100,
        100
      );

      setProgress(percentage);

      if (elapsed >= SLIDE_DURATION) {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [currentSlide]);

  return (
    <section className="relative w-full overflow-hidden bg-[#f7f7f7]">
      <div className="relative h-130 w-full sm:h-auto sm:aspect-[1.8/1] md:aspect-[2.2/1] lg:aspect-[2.55/1]">
        {slides.map((slide, index) => {
          const isActive = currentSlide === index;

          return (
            <div
              key={index}
              className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
                isActive
                  ? "translate-x-0"
                  : index < currentSlide
                    ? "-translate-x-full"
                    : "translate-x-full"
              }`}
            >
              {/* Desktop and Tablet Image */}
              <Image
                src={slide.desktopImage}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 639px) 0px, 100vw"
                className="hidden object-contain sm:block"
              />

              {/* Mobile Image */}
              <Image
                src={slide.mobileImage}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-fill sm:hidden"
              />
            </div>
          );
        })}
      </div>

      {/* Desktop and Tablet Progress Lines */}
      <div className="absolute bottom-3 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 sm:bottom-5 sm:flex">
        {slides.map((slide, index) => {
          const isActive = currentSlide === index;

          return (
            <button
              key={index}
              onClick={() => {
                setCurrentSlide(index);
                setProgress(0);
              }}
              aria-label={`Go to slide ${index + 1}`}
              className="relative h-1 w-8 overflow-hidden rounded-full bg-white/40 lg:w-10"
            >
              <span
                className="absolute left-0 top-0 h-full bg-white"
                style={{
                  width: isActive ? `${progress}%` : "0%",
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Mobile Dots */}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 sm:hidden">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSlide(index);
              setProgress(0);
            }}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
              currentSlide === index
                ? "bg-gray-700"
                : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
