
"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { favoriteProducts } from "@/constant/Home-Data";

export default function FavoritesSection() {
  const favoritesRef = useRef<HTMLDivElement>(null);

  const scrollFavorites = (direction: "left" | "right") => {
    if (!favoritesRef.current) return;

    favoritesRef.current.scrollBy({
      left: direction === "left" ? -600 : 600,
      behavior: "smooth",
    });
  };

  // Remove undefined or invalid products
  const validProducts = favoriteProducts.filter(
    (product) => product && typeof product === "object"
  );

  return (
    <section className="mt-12 w-full px-4 pb-12 sm:mt-16 sm:px-6 sm:pb-16 lg:mt-16 lg:px-12">
      {/* Heading and Slider Arrows */}
      <div className="mb-6 flex items-center justify-between sm:mb-8">
        <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl">
          OUR FAVORITES
        </h2>

        <div className="relative z-10 hidden shrink-0 items-center gap-3 text-gray-500 sm:flex sm:gap-5">
          <button
            type="button"
            aria-label="Previous products"
            onClick={() => scrollFavorites("left")}
            className="flex h-8 w-8 cursor-pointer items-center justify-center transition-colors duration-300 hover:text-black"
          >
            <ArrowLeft size={18} strokeWidth={1.5} />
          </button>

          <span className="h-5 w-px bg-gray-300" />

          <button
            type="button"
            aria-label="Next products"
            onClick={() => scrollFavorites("right")}
            className="flex h-8 w-8 cursor-pointer items-center justify-center transition-colors duration-300 hover:text-black"
          >
            <ArrowRight size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Products Slider */}
      <div
        ref={favoritesRef}
        className="flex cursor-pointer gap-4 overflow-x-auto scroll-smooth pb-4 sm:gap-7"
        style={{ scrollbarWidth: "none" }}
      >
        {validProducts.map((product, index) => (
          <div
            key={`${product.name}-${index}`}
            className="group w-60 shrink-0 sm:w-66.25"
          >
            {/* Product Image */}
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white">
              {product.discount && (
                <span className="absolute left-2 top-2 z-10 border border-gray-800 bg-white px-2 py-1 text-xs font-semibold text-gray-800">
                  {product.discount}
                </span>
              )}

              {/* Main Image */}
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 h-full w-full object-contain opacity-100 transition-opacity duration-500 ease-in-out group-hover:opacity-0"
              />

              {/* Hover Image */}
              {product.hoverImage && (
                <img
                  src={product.hoverImage}
                  alt={`${product.name} alternate view`}
                  className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
                />
              )}

              {/* Search Icon */}
              <button
                type="button"
                aria-label={`View ${product.name}`}
                className="absolute right-3 top-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/90 text-gray-800 opacity-100 shadow-md transition-all duration-300 hover:text-gray-600 sm:opacity-0 sm:group-hover:opacity-100"
              >
                <Search size={20} strokeWidth={1.5} />
              </button>

              {/* Add To Cart */}
              <button
                type="button"
                className="absolute bottom-3 left-3 right-3 z-20 h-10 cursor-pointer bg-[#29252d] text-sm font-bold tracking-[2px] text-[#d7ff00] opacity-100 transition-all duration-300 hover:bg-[#4b4552] sm:opacity-0 sm:group-hover:opacity-100"
              >
                ADD TO CART
              </button>
            </div>

            {/* Product Details */}
            <p className="mt-4 text-[11px] tracking-[1px] text-gray-500">
              RLAARLO
            </p>

            <a
              href="/"
              className="mt-1 inline text-[16px] leading-5.5 text-gray-800 [box-decoration-break:clone] [-webkit-box-decoration-break:clone] bg-[linear-gradient(to_right,#292929_0%,#292929_100%)] bg-size-[0%_1px] bg-bottom-left bg-no-repeat transition-[background-size] duration-500 ease-out group-hover:bg-size-[100%_1px]"
            >
              {product.name}
            </a>

            {/* Reviews */}
            <div className="mt-2 flex items-center gap-1 text-yellow-400">
              <span className="text-[18px] tracking-[-2px]">
                ★★★★★
              </span>

              {product.reviews && (
                <span className="ml-1 text-sm text-gray-700">
                  ({product.reviews})
                </span>
              )}
            </div>

            {/* Prices */}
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
          </div>
        ))}
      </div>
    </section>
  );
}
