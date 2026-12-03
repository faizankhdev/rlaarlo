
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = {
  image: string;
  alt: string;
};

type ImageSliderProps = {
  slides: Slide[];
  autoPlay?: boolean;
  interval?: number;
};

export default function ImageSlider({
  slides,
  autoPlay = false,
  interval = 4000,
}: ImageSliderProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;

    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, slides.length]);

  if (!slides.length) return null;

  return (
    <div className="relative mx-auto h-[280px] w-full overflow-hidden sm:h-[400px] lg:h-[600px]">
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            activeSlide === index
              ? "z-10 opacity-100"
              : "z-0 opacity-0"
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
      ))}

      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setActiveSlide(index)}
            className={`h-[4px] cursor-pointer transition-all duration-500 ${
              activeSlide === index
                ? "w-12 bg-white"
                : "w-8 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
