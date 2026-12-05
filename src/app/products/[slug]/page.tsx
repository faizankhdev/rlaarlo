
"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Star,
  ShoppingCart,
  Minus,
  Plus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";

import {
  vehicleProducts,
  recommendedProducts,
} from "@/constant/Rc-Cars-Data";

import { rcPartsProducts } from "@/constant/Rc-parts-Data";

import {
  vehicleShowcaseProducts,
} from "@/constant/Vehicle-Showcase-Data";

type Product = {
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
  scale?: string;
  category?: string;
  vehicleType?: string;
  description?: string;
  features?: string[];
  link?: string;
};

function createProductSlug(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const allProducts: Product[] = [
  ...vehicleProducts,
  ...recommendedProducts,
  ...rcPartsProducts,
  ...vehicleShowcaseProducts,
] as Product[];

function ProductDetailContent() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();

  const currentSlug = Array.isArray(params.slug)
    ? params.slug[0]
    : params.slug;

  const product = useMemo(() => {
    return allProducts.find(
      (item) => createProductSlug(item.name) === currentSlug
    );
  }, [currentSlug]);

  const isRcPart = product
    ? rcPartsProducts.some((item) => item.name === product.name)
    : false;

  const isShowcaseProduct = product
    ? vehicleShowcaseProducts.some((item) => item.name === product.name)
    : false;

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState(0);

  const images = useMemo(() => {
    if (!product) return [];

    return [
      product.image,
      product.hoverImage || product.image,
    ];
  }, [product]);

  const addToCart = () => {
    if (!product || product.available === false) return;

    try {
      const existingCart = JSON.parse(
        localStorage.getItem("rlaarlo-cart") || "[]"
      );

      const existingIndex = existingCart.findIndex(
        (item: Product & { quantity?: number }) =>
          item.id === product.id && item.name === product.name
      );

      if (existingIndex >= 0) {
        existingCart[existingIndex].quantity =
          (existingCart[existingIndex].quantity || 0) + quantity;
      } else {
        existingCart.push({
          ...product,
          quantity,
        });
      }

      localStorage.setItem(
        "rlaarlo-cart",
        JSON.stringify(existingCart)
      );

      setAdded(true);

      window.setTimeout(() => {
        setAdded(false);
      }, 2000);
    } catch {
      setAdded(false);
    }
  };

  const buyNow = () => {
    if (!product || product.available === false) return;

    try {
      localStorage.setItem(
        "rlaarlo-buy-now",
        JSON.stringify({
          ...product,
          quantity,
        })
      );

      router.push("/checkout?mode=buy-now");
    } catch {
      setAdded(false);
    }
  };

  if (!product) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
        <h1 className="text-3xl font-semibold text-[#222]">
          Product Not Found
        </h1>

        <p className="mt-4 text-lg text-gray-500">
          Sorry, this product could not be found.
        </p>

        <Link
          href="/"
          className="mt-7 bg-black px-9 py-4 text-base text-white transition hover:bg-[#d8f504] hover:text-black"
        >
          BACK TO HOME
        </Link>
      </main>
    );
  }

  const collectionLink = isRcPart
    ? "/rc-parts"
    : isShowcaseProduct
      ? "/vehicle-showcase"
      : "/rc-cars";

  const collectionName = isRcPart
    ? "RC Parts"
    : isShowcaseProduct
      ? "Vehicle Showcase"
      : "RC Cars";

  const productCategory =
    product.category ||
    product.vehicleType ||
    (isRcPart
      ? "RC Parts"
      : isShowcaseProduct
        ? "Vehicle Showcase"
        : "RC Vehicle");

  const accordionItems = [
    {
      title: "SHIPPING & DELIVERY",
      content:
        "Shipping and delivery details will be displayed during checkout. Delivery time may vary depending on your location.",
    },
    {
      title: "RETURNS POLICY",
      content:
        "Please contact our support team for assistance with product returns and exchanges.",
    },
    {
      title: "PAYMENT METHODS",
      content:
        "Available payment methods will be displayed during checkout.",
    },
    {
      title: "WARRANTY INFORMATION",
      content:
        "Please check the product documentation or contact customer support for warranty information.",
    },
    {
      title: "PRODUCT SPECIFICATIONS",
      content: `Brand: ${product.brand || "RLAARLO"}\nScale: ${product.scale || "Not specified"}\nCategory: ${productCategory}`,
    },
  ];

  const relatedProducts = allProducts
    .filter((item) => item.name !== product.name)
    .slice(0, 4);

  return (
    <main className="w-full overflow-hidden bg-[#f7f7f7] text-[#222]">
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-10 lg:py-10">
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-gray-500 sm:text-base">
          <Link href="/" className="transition hover:text-black">
            Home
          </Link>

          <ChevronRight size={16} />

          <Link
            href={collectionLink}
            className="transition hover:text-black"
          >
            {collectionName}
          </Link>

          <ChevronRight size={16} />

          <span className="text-black">{product.name}</span>
        </div>

        <section className="grid grid-cols-1 items-start gap-8 md:grid-cols-[1.05fr_0.95fr] lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="w-full">
            <div className="relative aspect-square overflow-hidden bg-white">
              {images[activeImage] && (
                <Image
                  src={images[activeImage]}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-contain p-3 sm:p-6"
                />
              )}

              {product.discount && (
                <span className="absolute left-4 top-4 z-10 bg-[#d8f504] px-4 py-2 text-sm font-bold text-black sm:text-base">
                  {product.discount}
                </span>
              )}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage((prev) =>
                        prev === 0 ? images.length - 1 : prev - 1
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow transition hover:bg-[#d8f504]"
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage((prev) =>
                        prev === images.length - 1 ? 0 : prev + 1
                      )
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow transition hover:bg-[#d8f504]"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            <div className="mt-4 flex justify-center gap-3 sm:gap-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`relative h-20 w-20 overflow-hidden bg-white sm:h-24 sm:w-24 ${
                    activeImage === index
                      ? "border-2 border-black"
                      : "border border-gray-200"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    sizes="96px"
                    className="object-contain p-1"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="w-full">
            {product.brand && (
              <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 sm:text-base">
                {product.brand}
              </p>
            )}

            <h1 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold sm:text-3xl">
                ${product.price.toFixed(2)}
              </span>

              {product.oldPrice !== undefined && (
                <span className="text-lg text-gray-400 line-through sm:text-xl">
                  ${product.oldPrice.toFixed(2)}
                </span>
              )}

              <span className="text-sm text-gray-500 sm:text-base">
                USD
              </span>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex text-[#e6a700]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={19}
                    fill={
                      index < Math.round(product.rating || 5)
                        ? "currentColor"
                        : "none"
                    }
                  />
                ))}
              </div>

              <span className="text-sm text-gray-500 sm:text-base">
                {product.reviews || 0} Reviews
              </span>
            </div>

            <div className="mt-6 border-t border-gray-300 pt-5">
              <p
                className={`mb-5 text-base font-semibold sm:text-lg ${
                  product.available === false
                    ? "text-red-600"
                    : "text-green-700"
                }`}
              >
                {product.available === false ? "Out of Stock" : "In Stock"}
              </p>

              <div className="flex items-center gap-5">
                <span className="text-base text-gray-700 sm:text-lg">
                  Quantity:
                </span>

                <div className="flex h-12 items-center border border-gray-300 bg-white">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => Math.max(1, prev - 1))
                    }
                    aria-label="Decrease quantity"
                    className="flex h-full w-12 items-center justify-center transition hover:bg-gray-100"
                  >
                    <Minus size={18} />
                  </button>

                  <span className="w-12 text-center text-base font-medium">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => prev + 1)}
                    aria-label="Increase quantity"
                    className="flex h-full w-12 items-center justify-center transition hover:bg-gray-100"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={addToCart}
                disabled={product.available === false}
                className="mt-5 flex h-14 w-full items-center justify-center gap-3 border border-black bg-white text-base font-bold tracking-wide text-black transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:text-lg"
              >
                {added ? (
                  <>
                    <Check size={20} />
                    ADDED TO CART
                  </>
                ) : (
                  <>
                    <ShoppingCart size={20} />
                    ADD TO CART
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={buyNow}
                disabled={product.available === false}
                className="mt-3 h-14 w-full bg-[#5427e8] text-base font-bold tracking-wide text-white transition hover:bg-[#4020b8] disabled:cursor-not-allowed disabled:opacity-50 sm:text-lg"
              >
                BUY IT NOW
              </button>
            </div>

            <div className="mt-8 text-base leading-8 text-[#333] sm:text-lg sm:leading-9">
              <h2 className="mb-4 text-xl font-bold text-[#222] sm:text-2xl">
                PRODUCT DESCRIPTION
              </h2>

              <p className="whitespace-pre-line">
                {product.description || product.name}
              </p>

              {product.features && product.features.length > 0 && (
                <>
                  <h3 className="mb-4 mt-7 text-xl font-bold text-[#222] sm:text-2xl">
                    KEY FEATURES
                  </h3>

                  <ul className="list-disc space-y-3 pl-6">
                    {product.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </>
              )}

              <p className="mt-6">
                Explore the product details and specifications before placing your order.
              </p>
            </div>

            <div className="mt-8 border-t border-gray-300">
              {accordionItems.map((item, index) => (
                <div key={item.title} className="border-b border-gray-300">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(
                        openAccordion === index ? null : index
                      )
                    }
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-bold tracking-wide sm:text-lg"
                  >
                    {item.title}

                    <ChevronDown
                      size={21}
                      className={`shrink-0 transition-transform ${
                        openAccordion === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openAccordion === index && (
                    <div className="whitespace-pre-line pb-5 text-base leading-8 text-gray-600 sm:text-lg sm:leading-9">
                      {item.content}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 border border-gray-200 bg-white">
              <div className="grid grid-cols-2">
                <button
                  type="button"
                  onClick={() => setActiveTab(0)}
                  className={`py-5 text-sm font-bold sm:text-base ${
                    activeTab === 0
                      ? "bg-gray-100 text-black"
                      : "text-gray-500"
                  }`}
                >
                  PRODUCT DETAILS
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab(1)}
                  className={`py-5 text-sm font-bold sm:text-base ${
                    activeTab === 1
                      ? "bg-gray-100 text-black"
                      : "text-gray-500"
                  }`}
                >
                  ADDITIONAL INFO
                </button>
              </div>

              <div className="min-h-28 border-t border-gray-200 p-5 text-base leading-8 text-gray-600 sm:text-lg">
                {activeTab === 0 ? (
                  <>
                    <p className="font-bold text-[#e66b36]">
                      {product.name}
                    </p>

                    <p className="mt-3">
                      Brand: {product.brand || "RLAARLO"}
                    </p>

                    <p>
                      Scale: {product.scale || "Not specified"}
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Category: {productCategory}
                    </p>

                    <p>
                      Availability: {product.available === false ? "Out of Stock" : "In Stock"}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="mt-20 sm:mt-24">
            <div className="mb-9 text-center">
              <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                YOU MAY ALSO LIKE
              </h2>

              <p className="mt-3 text-base text-gray-500 sm:text-lg">
                Explore more products from Rlaarlo
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-7">
              {relatedProducts.map((item) => (
                <Link
                  key={`${item.id}-${item.name}`}
                  href={`/products/${createProductSlug(item.name)}`}
                  className="group"
                >
                  <div className="relative aspect-square overflow-hidden bg-white">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="pt-4">
                    <h3 className="line-clamp-2 text-base font-semibold leading-7 transition group-hover:text-gray-500 sm:text-lg">
                      {item.name}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <span className="text-lg font-bold">
                        ${item.price.toFixed(2)}
                      </span>

                      {item.oldPrice !== undefined && (
                        <span className="text-base text-gray-400 line-through">
                          ${item.oldPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={null}>
      <ProductDetailContent />
    </Suspense>
  );
}
