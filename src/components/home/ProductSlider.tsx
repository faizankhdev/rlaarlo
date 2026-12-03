
"use client";

import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Search } from "lucide-react";
import { productSliderData } from "@/constant/Home-Data";

export default function ProductSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const [dragging, setDragging] = useState(false);

  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return;

    isDragging.current = true;
    setDragging(true);

    startX.current = event.pageX;
    scrollStart.current = sliderRef.current.scrollLeft;
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current || !sliderRef.current) return;

    event.preventDefault();

    const distance = event.pageX - startX.current;

    sliderRef.current.scrollLeft = scrollStart.current - distance;
  };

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
          <article
            key={product.id}
            className="group w-66.25 shrink-0"
          >
            {/* Product Image Container */}
            <div className="relative h-66.25 w-full overflow-hidden rounded-2xl bg-white">
              {/* Discount */}
              {product.discount && (
                <span className="absolute left-2 top-2 z-20 border border-gray-800 bg-white px-2 py-1 text-xs font-semibold text-gray-800">
                  {product.discount}
                </span>
              )}

              {/* Main Product Image */}
              <img
                src={product.image}
                alt={product.name}
                draggable={false}
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
                  product.hoverImage
                    ? "opacity-100 group-hover:opacity-0"
                    : "opacity-100"
                }`}
              />

              {/* Hover Product Image */}
              {product.hoverImage && (
                <img
                  src={product.hoverImage}
                  alt={`${product.name} alternate view`}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              )}

              {/* Search Icon - Top Right */}
              <button
                type="button"
                aria-label={`View ${product.name}`}
                className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:opacity-100 hover:bg-black hover:text-white"
              >
                <Search size={20} strokeWidth={1.8} />
              </button>

              {/* Add to Cart Button */}
              <button
                type="button"
                aria-label={`Add ${product.name} to cart`}
                className="absolute bottom-3 left-3 right-3 h-10 bg-[#29252d] text-sm font-bold tracking-[2px] text-[#d7ff00] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                ADD TO CART
              </button>
            </div>

            {/* Brand */}
            <p className="mt-3 text-[11px] tracking-[1px] text-gray-500">
              {product.brand}
            </p>

            {/* Product Name - Hover Underline on All Lines */}
            <a
              href={product.link}
              draggable={false}
              className="mt-1 inline text-[16px] leading-5.5 text-gray-800 no-underline [box-decoration-break:clone] [-webkit-box-decoration-break:clone] bg-[linear-gradient(to_right,#292929_0%,#292929_100%)] bg-size-[0%_1px] bg-bottom-left bg-no-repeat transition-[background-size] duration-500 ease-out group-hover:bg-size-[100%_1px]"
            >
              {product.name}
            </a>

            {/* Rating and Reviews */}
            <div className="mt-2 flex items-center gap-1 text-yellow-400">
              <span className="text-[18px] tracking-[-2px]">
                ★★★★★
              </span>

              {product.reviews !== undefined && (
                <span className="ml-1 text-sm text-gray-700">
                  ({product.reviews})
                </span>
              )}
            </div>

            {/* Old Price and Current Price */}
            <div className="mt-2 flex flex-wrap items-center gap-2 text-gray-900">
              {product.oldPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ${product.oldPrice} USD
                </span>
              )}

              <span className="text-base font-medium">
                ${product.price} USD
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
