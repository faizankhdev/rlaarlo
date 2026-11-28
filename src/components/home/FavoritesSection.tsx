
"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { favoriteProducts } from "@/constant/HomeData";

export default function FavoritesSection() {
  const favoritesRef = useRef<HTMLDivElement>(null);

  const scrollFavorites = (direction: "left" | "right") => {
    if (!favoritesRef.current) return;

    favoritesRef.current.scrollBy({
      left: direction === "left" ? -600 : 600,
      behavior: "smooth",
    });
  };

  return (
    <section className="mt-16 w-full px-6 pb-16 lg:px-12">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-800">
          OUR FAVORITES
        </h2>

        <div className="flex items-center gap-5 text-gray-500">
          <button
            type="button"
            aria-label="Previous products"
            onClick={() => scrollFavorites("left")}
            className="cursor-pointer transition-colors duration-300 hover:text-black"
          >
            <ArrowLeft size={18} strokeWidth={1.5} />
          </button>

          <span className="h-5 w-px bg-gray-300" />

          <button
            type="button"
            aria-label="Next products"
            onClick={() => scrollFavorites("right")}
            className="cursor-pointer transition-colors duration-300 hover:text-black"
          >
            <ArrowRight size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div
        ref={favoritesRef}
        className="flex cursor-pointer gap-7 overflow-x-auto scroll-smooth pb-4"
        style={{ scrollbarWidth: "none" }}
      >
        {favoriteProducts.map((product, index) => (
          <div key={index} className="group w-66.25 shrink-0">
            <div className="relative h-66.25 w-full overflow-hidden rounded-2xl bg-white">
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
              <img
                src={product.hoverImage}
                alt={`${product.name} alternate view`}
                className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
              />

              {/* Search Icon - Hover */}
              <button
                type="button"
                aria-label={`View ${product.name}`}
                className="absolute right-3 top-3 z-20 flex cursor-pointer h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-800 hover:text-gray-600 opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100"
              >
                <Search size={20} strokeWidth={1.5} />
              </button>

              {/* Add To Cart Button - Hover */}
              <button
                type="button"
                className="absolute bottom-3 cursor-pointer left-3 right-3 z-20 h-10 bg-[#29252d] hover:bg-[#4b4552] text-sm font-bold tracking-[2px] text-[#d7ff00] opacity-0 transition-all duration-300 group-hover:opacity-100"
              >
                ADD TO CART
              </button>
            </div>

            <p className="mt-4 text-[11px] tracking-[1px] text-gray-500">
              RLAARLO
            </p>

            <a
              href="/"
              className="mt-1 inline text-[16px] leading-5.5 text-gray-800 [box-decoration-break:clone] [-webkit-box-decoration-break:clone] bg-[linear-gradient(to_right,#292929_0%,#292929_100%)] bg-size-[0%_1px] bg-bottom-left bg-no-repeat transition-[background-size] duration-500 ease-out group-hover:bg-size-[100%_1px]"
            >
              {product.name}
            </a>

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
