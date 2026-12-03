
"use client";

import Image from "next/image";
import {
  Search,
  ShoppingCart,
  Check,
} from "lucide-react";

export type ProductCardItem = {
  id: number;
  name: string;
  image: string;
  hoverImage?: string;
  price: number;
  oldPrice?: number;
  discount?: string;
  brand?: string;
  reviews?: number;
  rating?: number;
  available?: boolean;
  link?: string;
};

type ProductCardProps = {
  product: ProductCardItem;
  variant?: "catalog" | "ak962" | "slider";
  onQuickView?: (product: ProductCardItem) => void;
  onAddToCart?: (id: number) => void;
  isAdded?: boolean;
  showQuickView?: boolean;
  showAddToCart?: boolean;
};

export default function ProductCard({
  product,
  variant = "catalog",
  onQuickView,
  onAddToCart,
  isAdded = false,
  showQuickView = false,
  showAddToCart = false,
}: ProductCardProps) {
  const isSpecial = variant === "ak962" || variant === "slider";

  return (
    <article className="group min-w-0 cursor-pointer">

      {/* Product Image */}
      <div
        className={`relative aspect-square w-full overflow-hidden bg-white ${
          isSpecial ? "rounded-2xl" : "rounded-md"
        }`}
      >

        {/* Discount */}
        {product.discount && (
          <span className={`absolute left-2 top-2 z-20 border border-gray-800 bg-white px-2 py-1 text-xs font-semibold text-gray-800 ${
            variant === "catalog" ? "font-medium" : ""
          }`}>
            {product.discount}
          </span>
        )}

        {/* Main Image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          draggable={false}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-contain ${
            variant === "catalog" ? "p-2" : ""
          } ${
            product.hoverImage
              ? "opacity-100 transition-opacity duration-700 group-hover:opacity-0"
              : "opacity-100"
          }`}
        />

        {/* Hover Image */}
        {product.hoverImage && (
          <Image
            src={product.hoverImage}
            alt={`${product.name} alternate view`}
            fill
            draggable={false}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-contain ${
              variant === "catalog" ? "p-2" : ""
            } opacity-0 transition-opacity duration-700 group-hover:opacity-100`}
          />
        )}

        {/* Search Icon */}
        {(onQuickView || showQuickView) && (
          <button
            type="button"
            onClick={() => onQuickView?.(product)}
            aria-label={`Quick view ${product.name}`}
            className={`absolute right-3 top-3 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-md transition-all duration-300 hover:bg-black hover:text-white ${
              isSpecial
                ? "opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                : "opacity-100 md:-translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
            }`}
          >
            <Search size={18} strokeWidth={1.6} />
          </button>
        )}

        {/* Add To Cart */}
        {(onAddToCart || showAddToCart) && (
          <div
            className={`absolute bottom-0 left-0 right-0 z-30 p-2 transition-all duration-500 ${
              isSpecial
                ? "bottom-3 left-3 right-3 p-0 opacity-0 group-hover:opacity-100"
                : "translate-y-0 opacity-100 md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
            }`}
          >
            <button
              type="button"
              disabled={product.available === false}
              onClick={() => onAddToCart?.(product.id)}
              className={`flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed ${
                product.available === false
                  ? "bg-gray-300 text-gray-600"
                  : isAdded
                    ? "bg-green-600 text-white"
                    : variant === "ak962" || variant === "slider"
                      ? "bg-[#29252d] text-[#d7ff00] hover:bg-[#4b4552]"
                      : "bg-black text-white hover:bg-neutral-700"
              }`}
            >
              {product.available === false ? (
                "SOLD OUT"
              ) : isAdded ? (
                <>
                  <Check size={14} />
                  ADDED TO CART
                </>
              ) : (
                <>
                  <ShoppingCart size={14} />
                  ADD TO CART
                </>
              )}
            </button>
          </div>
        )}

      </div>

      {/* Product Details */}
      <div className={isSpecial ? "pt-3" : "pt-2"}>

        <p className={`mb-1 text-xs text-gray-500 ${
          isSpecial ? "text-[11px] tracking-[1px]" : "uppercase"
        }`}>
          {product.brand || "RLAARLO"}
        </p>

        {/* Product Name */}
        {product.link ? (
          <a
            href={product.link}
            draggable={false}
            className="mt-1 inline text-sm leading-relaxed text-gray-800 no-underline [box-decoration-break:clone] [-webkit-box-decoration-break:clone] bg-[linear-gradient(to_right,#292929_0%,#292929_100%)] bg-size-[0%_1px] bg-bottom-left bg-no-repeat transition-[background-size] duration-500 ease-out group-hover:bg-size-[100%_1px] md:text-base"
          >
            {product.name}
          </a>
        ) : (
          <h3 className={`cursor-pointer font-medium leading-relaxed group-hover:underline ${
            variant === "catalog"
              ? "min-h-10 text-sm"
              : "text-sm md:text-base"
          }`}>
            {product.name}
          </h3>
        )}

        {/* Rating */}
        {(product.rating !== undefined || product.reviews !== undefined) && (
          <div className={`flex items-center gap-1 ${
            variant === "catalog" ? "mt-1" : "mt-2"
          }`}>
            <span className={`tracking-tight text-yellow-400 ${
              variant === "catalog" ? "text-sm" : "text-[18px] tracking-[-2px]"
            }`}>
              {"★".repeat(product.rating ?? 5)}
            </span>

            {product.reviews !== undefined && (
              <span className={`text-gray-600 ${
                variant === "catalog" ? "text-xs" : "ml-1 text-sm"
              }`}>
                ({product.reviews})
              </span>
            )}
          </div>
        )}

        {/* Prices */}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-gray-900">

          {product.oldPrice !== undefined && (
            <span className={`text-gray-400 line-through ${
              variant === "catalog" ? "text-xs" : "text-sm"
            }`}>
              ${product.oldPrice} USD
            </span>
          )}

          <span className={`font-medium ${
            variant === "catalog" ? "text-sm font-semibold" : "text-base"
          }`}>
            ${product.price.toFixed(2)} USD
          </span>

        </div>

      </div>
    </article>
  );
}
