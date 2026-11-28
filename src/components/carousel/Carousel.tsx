
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/homepageimages/sliderimages/image1.webp",
    alt: "RC Monster Truck",
  },
  {
    image: "/images/homepageimages/sliderimages/image2.webp",
    alt: "RC Car",
  },
  {
    image: "/images/homepageimages/sliderimages/image3.webp",
    alt: "RC Off Road Truck",
  },
  {
    image: "/images/homepageimages/sliderimages/image4.webp",
    alt: "RC Hobby Car",
  },
];

const SLIDE_DURATION = 10000;

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  // Progress and image change stay synchronized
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
    <section className="relative w-full overflow-hidden">
      {/* Carousel Images */}
      <div className="relative aspect-[2.55/1] min-h-140 max-h-190 w-full">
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
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          );
        })}
      </div>

      {/* Progress Lines */}
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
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
              className="relative h-1 w-10 overflow-hidden rounded-full bg-white/40"
            >
              {/* Smooth progress for active image */}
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
    </section>
  );
}
