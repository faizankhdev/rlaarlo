
"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingCart, Check } from "lucide-react";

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
  scale?: string;
  category?: string;
  vehicleType?: string;
  [key: string]: unknown;
};

type ProductCardProps = {
  product: ProductCardItem;
  variant?: "catalog" | "ak962" | "slider";
  onQuickView?: (product: ProductCardItem) => void;
  onAddToCart?: (product: ProductCardItem) => void;
  isAdded?: boolean;
  showQuickView?: boolean;
  showAddToCart?: boolean;
};

export function createProductSlug(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ProductCard({
  product,
  variant = "catalog",
  onQuickView,
  onAddToCart,
  isAdded = false,
  showQuickView = true,
  showAddToCart = true,
}: ProductCardProps) {
  const detailLink = `/products/${createProductSlug(product.name)}`;

  const handleAddToCart = () => {
    try {
      const cart = JSON.parse(
        localStorage.getItem("rlaarlo-cart") || "[]"
      );

      const slug = createProductSlug(product.name);

      const existingIndex = cart.findIndex(
        (item: ProductCardItem & { quantity: number; slug?: string }) =>
          (item.slug || createProductSlug(item.name)) === slug
      );

      if (existingIndex !== -1) {
        cart[existingIndex].quantity =
          (cart[existingIndex].quantity || 1) + 1;
      } else {
        cart.push({
          ...product,
          slug,
          quantity: 1,
        });
      }

      localStorage.setItem("rlaarlo-cart", JSON.stringify(cart));

      window.dispatchEvent(new Event("cart-updated"));
    } catch (error) {
      console.error("Unable to add product to cart:", error);
    }

    onAddToCart?.(product);
  };

  return (
    <div className="group min-w-0">
      <div className="relative aspect-square w-full overflow-hidden bg-white">
        {product.discount && (
          <span className="absolute left-2 top-2 z-20 border border-gray-800 bg-white px-2 py-1 text-[10px] font-semibold text-gray-800 sm:text-xs">
            {product.discount}
          </span>
        )}

        <Link
          href={detailLink}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 z-0"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-contain transition-opacity duration-500 ${
              product.hoverImage
                ? "opacity-100 group-hover:opacity-0"
                : "opacity-100"
            }`}
          />

          {product.hoverImage && (
            <Image
              src={product.hoverImage}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {showQuickView && onQuickView && (
          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            onClick={() => onQuickView(product)}
            className="absolute right-2 top-2 z-20 hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-gray-800 shadow-md transition-all hover:bg-gray-100 sm:flex sm:right-3 sm:top-3 sm:h-11 sm:w-11 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <Search size={19} strokeWidth={1.5} />
          </button>
        )}

        {showAddToCart && onAddToCart && (
          <button
            type="button"
            onClick={handleAddToCart}
            className={`absolute bottom-2 left-2 right-2 z-20 hidden h-9 cursor-pointer items-center justify-center gap-2 text-[10px] font-bold tracking-[1px] transition-all sm:flex sm:bottom-3 sm:left-3 sm:right-3 sm:h-10 sm:text-xs sm:tracking-[2px] ${
              isAdded
                ? "bg-[#d8f504] text-black"
                : "bg-[#29252d] text-[#d7ff00] hover:bg-[#4b4552]"
            } sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100`}
          >
            {isAdded ? (
              <>
                <Check size={15} />
                ADDED
              </>
            ) : (
              <>
                <ShoppingCart size={15} />
                ADD TO CART
              </>
            )}
          </button>
        )}
      </div>

      <div className="pt-3">
        <p className="text-[10px] tracking-[1px] text-gray-500 sm:text-[11px]">
          {product.brand || "RLAARLO"}
        </p>

        <Link
          href={detailLink}
          className="mt-1 inline-block text-sm leading-5 text-gray-800 transition-colors hover:text-gray-500 sm:text-base"
        >
          {product.name}
        </Link>

        <div className="mt-2 flex flex-wrap items-center gap-1 text-yellow-400">
          <span className="text-base tracking-[-2px] sm:text-lg">
            {"★".repeat(Math.max(0, Math.min(5, product.rating ?? 5)))}
          </span>

          {product.reviews !== undefined && (
            <span className="ml-1 text-xs text-gray-600 sm:text-sm">
              ({product.reviews})
            </span>
          )}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-gray-900">
          {product.oldPrice !== undefined && (
            <span className="text-xs text-gray-400 line-through sm:text-sm">
              ${product.oldPrice.toFixed(2)} USD
            </span>
          )}

          <span className="text-sm font-medium sm:text-base">
            ${product.price.toFixed(2)} USD
          </span>
        </div>
      </div>
    </div>
  );
}
