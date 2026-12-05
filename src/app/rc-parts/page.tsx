
"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ShoppingCart,
  X,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";

import {
  rcPartsProducts,
  type RCPart,
} from "@/constant/Rc-parts-Data";

import {
  recommendedProducts,
  vehicleArticles,
} from "@/constant/Rc-Cars-Data";

import ProductCard, {
  type ProductCardItem,
} from "@/components/products/ProductCard";

// ================= GRID ICON =================

function GridIcon({ columns }: { columns: number }) {
  return (
    <span
      className="grid h-[17px] w-[22px] gap-[2px]"
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
      }}
    >
      {Array.from({ length: columns * 2 }).map((_, index) => (
        <span key={index} className="border border-current" />
      ))}
    </span>
  );
}

// ================= ARTICLE CARD =================

function ArticleCard({
  article,
}: {
  article: (typeof vehicleArticles)[number];
}) {
  return (
    <div className="group flex h-full cursor-pointer flex-col bg-[#f0f0f0]">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col px-3 pb-4 pt-3 sm:px-4 sm:pb-5 sm:pt-4 md:px-5">
        <h3 className="mb-4 text-base font-semibold sm:mb-5 sm:text-lg md:text-xl">
          {article.title}
        </h3>

        <p className="flex-1 text-xs leading-relaxed text-[#333] sm:text-sm">
          {article.description}
        </p>

        <a
          href={article.link}
          className="mt-6 flex cursor-pointer items-center justify-between border-b border-gray-300 pb-2 pt-3 text-xs font-semibold transition-colors hover:border-black sm:mt-8 sm:text-sm"
        >
          <span>View Now</span>
          <span className="transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </a>
      </div>
    </div>
  );
}

// ================= MAIN PAGE =================

export default function RCPartsPage() {
  const [availability, setAvailability] = useState<
    "all" | "available" | "sold"
  >("all");

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);

  const [sortBy, setSortBy] = useState("featured");
  const [gridColumns, setGridColumns] = useState<2 | 3 | 4>(4);

  const [quickView, setQuickView] = useState<ProductCardItem | null>(null);
  const [addedItems, setAddedItems] = useState<number[]>([]);

  const [availabilityOpen, setAvailabilityOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);
  const [categoryOpen, setCategoryOpen] = useState(true);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // ================= CATEGORIES =================

  const categories = [
    "Electronics",
    "Metal Parts",
    "Suspension",
    "Drivetrain",
    "Wheels & Tires",
    "Motor Parts",
    "Chassis",
  ];

  // ================= PRODUCT COUNTS =================

  const inStockCount = rcPartsProducts.filter(
    (item) => item.available === true
  ).length;

  const outOfStockCount = rcPartsProducts.filter(
    (item) => item.available === false
  ).length;

  // ================= ADD TO CART =================

  const handleAddToCart = (id: number) => {
    setAddedItems((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  // ================= CATEGORY FILTER =================

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {
    setAvailability("all");
    setSelectedCategories([]);
    setMinPrice(0);
    setMaxPrice(1000);
    setSortBy("featured");
  };

  // ================= FILTER PRODUCTS =================

  const filteredProducts = useMemo(() => {
    let products = [...rcPartsProducts] as RCPart[];

    if (availability === "available") {
      products = products.filter((item) => item.available === true);
    }

    if (availability === "sold") {
      products = products.filter((item) => item.available === false);
    }

    products = products.filter(
      (item) => item.price >= minPrice && item.price <= maxPrice
    );

    if (selectedCategories.length > 0) {
      products = products.filter((item) =>
        selectedCategories.includes(item.category)
      );
    }

    if (sortBy === "price-low") {
      products.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-high") {
      products.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "name") {
      products.sort((a, b) => a.name.localeCompare(b.name));
    }

    return products;
  }, [
    availability,
    selectedCategories,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  // ================= GRID CLASSES =================

  const gridClass =
    gridColumns === 2
      ? "grid-cols-2 sm:grid-cols-2"
      : gridColumns === 3
        ? "grid-cols-2 sm:grid-cols-3"
        : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";

  // ================= ACTIVE FILTER COUNT =================

  const activeFiltersCount =
    (availability !== "all" ? 1 : 0) +
    selectedCategories.length +
    (minPrice > 0 || maxPrice < 1000 ? 1 : 0);

  return (
    <main className="w-full overflow-hidden bg-[#f7f7f7] pt-28 text-[#292929] sm:pt-32 md:pt-35 lg:pt-40">

      {/* ================= PAGE HEADING ================= */}

      <section className="px-3 pb-5 sm:px-4 md:px-7">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
          All RC Car Parts
        </h1>

        <div className="mt-3 hidden items-center gap-2 text-xs text-gray-500 md:flex">
          <span>{activeFiltersCount} filters selected</span>

          {activeFiltersCount > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="ml-1 cursor-pointer underline underline-offset-2 hover:text-black"
            >
              Clear all
            </button>
          )}
        </div>
      </section>

      {/* ================= MOBILE FILTER OVERLAY ================= */}

      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/50 md:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-[88%] max-w-[380px] overflow-y-auto bg-white p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
              <h2 className="text-lg font-semibold">
                Filter and Sort
              </h2>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center"
              >
                <X size={22} />
              </button>
            </div>

            {/* MOBILE SORT */}

            <div className="mb-5 border-b border-[#292929] pb-5">
              <label className="mb-3 block text-sm font-medium">
                Sort by
              </label>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-11 w-full appearance-none border border-[#292929] bg-white px-3 pr-9 text-sm outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="name">Alphabetically, A-Z</option>
                  <option value="price-low">Price, low to high</option>
                  <option value="price-high">Price, high to low</option>
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>

            {/* MOBILE AVAILABILITY */}

            <div className="border-b border-[#292929] pb-5">
              <button
                type="button"
                onClick={() => setAvailabilityOpen(!availabilityOpen)}
                className="flex w-full items-center justify-between py-3 text-sm font-medium"
              >
                Availability
                <ChevronDown
                  size={17}
                  className={`transition-transform ${
                    availabilityOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {availabilityOpen && (
                <div className="flex flex-col gap-4 pb-3 text-sm text-gray-700">
                  <button
                    type="button"
                    onClick={() => setAvailability("all")}
                    className="w-fit underline underline-offset-4"
                  >
                    Reset
                  </button>

                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={availability === "available"}
                      onChange={() =>
                        setAvailability(
                          availability === "available" ? "all" : "available"
                        )
                      }
                      className="h-4 w-4 accent-black"
                    />
                    In stock ({inStockCount})
                  </label>

                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={availability === "sold"}
                      onChange={() =>
                        setAvailability(
                          availability === "sold" ? "all" : "sold"
                        )
                      }
                      className="h-4 w-4 accent-black"
                    />
                    Out of stock ({outOfStockCount})
                  </label>
                </div>
              )}
            </div>

            {/* MOBILE PRICE */}

            <div className="border-b border-[#292929] py-4">
              <button
                type="button"
                onClick={() => setPriceOpen(!priceOpen)}
                className="flex w-full items-center justify-between text-sm font-medium"
              >
                Price
                <ChevronDown
                  size={17}
                  className={`transition-transform ${
                    priceOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {priceOpen && (
                <div className="pt-5">
                  <p className="mb-3 text-xs font-medium text-gray-500">
                    SHOW:
                  </p>

                  <div className="relative mb-4 h-5">
                    <div className="absolute left-0 right-0 top-2 h-[2px] bg-gray-300" />

                    <div
                      className="absolute top-2 h-[2px] bg-black"
                      style={{
                        left: `${(minPrice / 1000) * 100}%`,
                        right: `${100 - (maxPrice / 1000) * 100}%`,
                      }}
                    />

                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="10"
                      value={minPrice}
                      onChange={(e) =>
                        setMinPrice(
                          Math.min(Number(e.target.value), maxPrice)
                        )
                      }
                      className="pointer-events-none absolute top-0 h-5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
                    />

                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="10"
                      value={maxPrice}
                      onChange={(e) =>
                        setMaxPrice(
                          Math.max(Number(e.target.value), minPrice)
                        )
                      }
                      className="pointer-events-none absolute top-0 h-5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
                    />
                  </div>

                  <div className="flex justify-between text-sm text-gray-600">
                    <span>${minPrice}</span>
                    <span>${maxPrice} USD</span>
                  </div>

                  <p className="mt-3 text-sm text-gray-500">
                    Price: ${minPrice} – ${maxPrice}
                  </p>
                </div>
              )}
            </div>

            {/* MOBILE CATEGORY */}

            <div className="border-b border-[#292929]">
              <button
                type="button"
                onClick={() => setCategoryOpen(!categoryOpen)}
                className="flex w-full items-center justify-between py-4 text-sm font-medium"
              >
                Type
                <ChevronDown
                  size={17}
                  className={`transition-transform ${
                    categoryOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {categoryOpen && (
                <div className="pb-5">
                  <button
                    type="button"
                    onClick={() => setSelectedCategories([])}
                    className="mb-4 text-xs text-gray-500 underline underline-offset-2"
                  >
                    CLEAR SELECTION
                  </button>

                  <div className="flex max-h-72 flex-col gap-4 overflow-y-auto pr-1 text-sm text-gray-700">
                    {categories.map((category) => (
                      <label
                        key={category}
                        className="flex cursor-pointer items-center gap-2"
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => toggleCategory(category)}
                          className="h-4 w-4 accent-black"
                        />
                        {category}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={clearFilters}
                className="flex-1 border border-black py-3 text-xs font-semibold"
              >
                CLEAR ALL
              </button>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 bg-black py-3 text-xs font-semibold text-white"
              >
                VIEW {filteredProducts.length} PRODUCTS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= SIDEBAR AND PRODUCTS ================= */}

      <section className="flex flex-col items-start gap-4 px-2 pb-12 sm:px-3 md:flex-row md:gap-7 md:px-6 md:pb-16">

        {/* ================= DESKTOP SIDEBAR ================= */}

        <aside className="hidden w-60 shrink-0 border-r border-[#dedede] pr-6 md:block">

          <div className="border-b border-[#292929] pb-5">
            <button
              type="button"
              onClick={() => setAvailabilityOpen(!availabilityOpen)}
              className="flex w-full items-center justify-between py-3 text-base font-medium"
            >
              Availability
              <ChevronDown
                size={17}
                className={availabilityOpen ? "rotate-180" : ""}
              />
            </button>

            {availabilityOpen && (
              <div className="pb-3">
                <button
                  type="button"
                  onClick={() => setAvailability("all")}
                  className="mb-4 text-sm underline underline-offset-4"
                >
                  Reset
                </button>

                <div className="flex flex-col gap-4 text-sm text-gray-700">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={availability === "available"}
                      onChange={() =>
                        setAvailability(
                          availability === "available" ? "all" : "available"
                        )
                      }
                      className="h-4 w-4 accent-black"
                    />
                    In stock ({inStockCount})
                  </label>

                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={availability === "sold"}
                      onChange={() =>
                        setAvailability(
                          availability === "sold" ? "all" : "sold"
                        )
                      }
                      className="h-4 w-4 accent-black"
                    />
                    Out of stock ({outOfStockCount})
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="border-b border-[#292929] py-4">
            <button
              type="button"
              onClick={() => setPriceOpen(!priceOpen)}
              className="flex w-full items-center justify-between text-base font-medium"
            >
              Price
              <ChevronDown
                size={17}
                className={priceOpen ? "rotate-180" : ""}
              />
            </button>

            {priceOpen && (
              <div className="pt-5">
                <p className="mb-3 text-xs font-medium text-gray-500">
                  SHOW:
                </p>

                <div className="relative mb-4 h-5">
                  <div className="absolute left-0 right-0 top-2 h-[2px] bg-gray-300" />

                  <div
                    className="absolute top-2 h-[2px] bg-black"
                    style={{
                      left: `${(minPrice / 1000) * 100}%`,
                      right: `${100 - (maxPrice / 1000) * 100}%`,
                    }}
                  />

                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={minPrice}
                    onChange={(e) =>
                      setMinPrice(
                        Math.min(Number(e.target.value), maxPrice)
                      )
                    }
                    className="pointer-events-none absolute top-0 h-5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
                  />

                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={maxPrice}
                    onChange={(e) =>
                      setMaxPrice(
                        Math.max(Number(e.target.value), minPrice)
                      )
                    }
                    className="pointer-events-none absolute top-0 h-5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
                  />
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>${minPrice}</span>
                  <span>${maxPrice} USD</span>
                </div>

                <p className="mt-3 text-sm text-gray-500">
                  Price: ${minPrice} – ${maxPrice}
                </p>
              </div>
            )}
          </div>

          <div className="border-b border-[#292929]">
            <button
              type="button"
              onClick={() => setCategoryOpen(!categoryOpen)}
              className="flex w-full items-center justify-between py-4 text-base font-medium"
            >
              Type
              <ChevronDown
                size={17}
                className={categoryOpen ? "rotate-180" : ""}
              />
            </button>

            {categoryOpen && (
              <div className="pb-5">
                <button
                  type="button"
                  onClick={() => setSelectedCategories([])}
                  className="mb-4 text-xs text-gray-500 underline underline-offset-2"
                >
                  CLEAR SELECTION
                </button>

                <div className="flex max-h-72 flex-col gap-4 overflow-y-auto pr-1 text-sm text-gray-700">
                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex cursor-pointer items-center gap-2"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => toggleCategory(category)}
                        className="h-4 w-4 accent-black"
                      />
                      {category}
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 text-sm underline underline-offset-4 hover:text-gray-500"
          >
            Clear all filters
          </button>
        </aside>

        {/* ================= PRODUCT LISTING ================= */}

        <div className="w-full min-w-0 flex-1">

          {/* ================= MOBILE FILTER AND SORT ================= */}

          <div className="mb-5 md:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="flex h-10 w-full items-center justify-center gap-3 bg-[#292929] text-[11px] font-semibold tracking-[3px] text-[#d5f000]"
            >
              <SlidersHorizontal size={15} />
              FILTER AND SORT
            </button>

            <p className="mt-4 text-xs text-gray-500">
              {filteredProducts.length} products
            </p>
          </div>

          {/* ================= DESKTOP SORT AND GRID ================= */}

          <div className="mb-5 hidden md:block">
            <div className="flex items-center justify-between gap-3">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="h-[39px] w-[190px] appearance-none border border-[#292929] bg-transparent px-4 pr-9 text-[11px] font-semibold tracking-[2px] outline-none"
                >
                  <option value="featured">SORT BY</option>
                  <option value="name">Alphabetically, A-Z</option>
                  <option value="price-low">Price, low to high</option>
                  <option value="price-high">Price, high to low</option>
                </select>

                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                />
              </div>

              <div className="flex items-center gap-4 text-[#292929]">
                {[2, 3, 4].map((columns) => (
                  <button
                    key={columns}
                    type="button"
                    onClick={() =>
                      setGridColumns(columns as 2 | 3 | 4)
                    }
                    aria-label={`${columns} columns`}
                    aria-pressed={gridColumns === columns}
                    className={`flex cursor-pointer items-start gap-[2px] transition-opacity ${
                      gridColumns === columns
                        ? "opacity-100"
                        : "opacity-50 hover:opacity-100"
                    }`}
                  >
                    <GridIcon columns={columns} />
                    <sup className="relative -top-1 text-[10px] leading-none">
                      {columns}
                    </sup>
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              {filteredProducts.length} products
            </p>
          </div>

          {/* ================= PRODUCT GRID ================= */}

          <div
            className={`grid ${gridClass} gap-x-2 gap-y-5 sm:gap-x-3 sm:gap-y-7 md:gap-x-5 md:gap-y-9`}
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="catalog"
                onQuickView={(item) => setQuickView(item)}
                onAddToCart={(product) => handleAddToCart(product.id)}
                isAdded={addedItems.includes(product.id)}
              />
            ))}
          </div>

          {/* ================= NO PRODUCTS ================= */}

          {filteredProducts.length === 0 && (
            <div className="py-16 text-center">
              <h3 className="text-lg font-medium">
                No products found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Try changing your filters.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ================= YOU MAY ALSO LIKE ================= */}

      <section className="px-2 pb-10 pt-7 sm:px-4 sm:pb-12 sm:pt-8 md:px-7">
        <h2 className="mb-6 text-center text-xl font-semibold sm:mb-8 sm:text-2xl md:text-3xl">
          You May Also Like
        </h2>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4 md:gap-7">
          {recommendedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="catalog"
              onQuickView={(item) => setQuickView(item)}
              onAddToCart={(product) => handleAddToCart(product.id)}
              isAdded={addedItems.includes(product.id)}
            />
          ))}
        </div>
      </section>

      {/* ================= ARTICLES ================= */}

      <section className="px-2 pb-12 pt-5 sm:px-4 sm:pb-16 md:px-7">
        <h2 className="mb-6 text-center text-lg font-semibold uppercase tracking-wide sm:mb-8 sm:text-xl md:text-3xl">
          Check Out Rlaarlo More Article
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 md:gap-7">
          {vehicleArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* ================= QUICK VIEW MODAL ================= */}

      {quickView && (
        <div
          className="fixed inset-0 z-[110] flex cursor-pointer items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-4"
          onClick={() => setQuickView(null)}
        >
          <div
            className="relative my-auto grid w-full max-w-3xl cursor-default grid-cols-1 gap-4 rounded-lg bg-white p-4 sm:gap-6 sm:p-5 md:grid-cols-2 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickView(null)}
              aria-label="Close quick view"
              className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100 sm:right-3 sm:top-3 sm:h-10 sm:w-10"
            >
              <X size={21} />
            </button>

            <div className="relative mx-auto aspect-square w-full max-w-72 overflow-hidden rounded-md bg-[#f7f7f7] md:max-w-none">
              <Image
                src={quickView.image}
                alt={quickView.name}
                fill
                sizes="(max-width: 768px) 100vw, 375px"
                className="object-contain p-4 sm:p-5"
              />
            </div>

            <div className="flex flex-col justify-center pr-1 sm:pr-5">
              <p className="mb-2 text-[10px] tracking-widest text-gray-400 sm:mb-3 sm:text-xs">
                RLAARLO
              </p>

              <h2 className="text-lg font-semibold leading-relaxed sm:text-xl md:text-2xl">
                {quickView.name}
              </h2>

              <div className="mt-2 flex items-center gap-2 sm:mt-3">
                <span className="text-yellow-400">
                  {"★".repeat(quickView.rating || 0)}
                </span>
                <span className="text-xs text-gray-500">
                  ({quickView.reviews || 0} reviews)
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3 sm:mt-5">
                <span className="text-lg font-semibold sm:text-xl">
                  ${quickView.price.toFixed(2)} USD
                </span>

                {quickView.oldPrice !== undefined && (
                  <span className="text-sm text-gray-400 line-through">
                    ${quickView.oldPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <button
                type="button"
                disabled={quickView.available === false}
                onClick={() => {
                  handleAddToCart(quickView.id);
                  setQuickView(null);
                }}
                className="mt-5 flex w-full items-center justify-center gap-2 bg-black py-3 text-xs font-semibold tracking-widest text-white hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-gray-400 sm:mt-7"
              >
                <ShoppingCart size={16} />
                {quickView.available === false
                  ? "SOLD OUT"
                  : "ADD TO CART"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
