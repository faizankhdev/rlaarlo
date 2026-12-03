
"use client";

import { useRef, useState } from "react";
import type { MouseEvent } from "react";

import { productSliderData } from "@/constant/Home-Data";
import ProductCard from "@/components/";

export default function ProductSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const [dragging, setDragging] = useState(false);

  // Mouse Drag Start
  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return;

    isDragging.current = true;
    setDragging(true);

    startX.current = event.pageX;
    scrollStart.current = sliderRef.current.scrollLeft;
  };

  // Mouse Drag Move
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current || !sliderRef.current) return;

    event.preventDefault();

    const distance = event.pageX - startX.current;

    sliderRef.current.scrollLeft = scrollStart.current - distance;
  };

  // Mouse Drag Stop
  const stopDragging = () => {
    isDragging.current = false;
    setDragging(false);
  };

  return (
    <section className="w-full overflow-hidden px-6 py-8 lg:px-12">

      <div
        ref={sliderRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onDragStart={(event) => event.preventDefault()}
        className={`flex gap-7 overflow-x-auto scroll-smooth pb-4 ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
        style={{ scrollbarWidth: "none" }}
      >

        {productSliderData.map((product) => (
          <div
            key={product.id}
            className="w-66.25 shrink-0"
          >

            <ProductCard
              product={product}
              variant="slider"
              showQuickView
              showAddToCart
            />

          </div>
        ))}

      </div>

    </section>
  );
}
