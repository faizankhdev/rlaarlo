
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
  vehicleShowcaseProducts,
  type ShowcaseProduct,
} from "@/constant/Vehicle-Showcase-Data";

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

      <div className="flex flex-1 flex-col px-4 pb-5 pt-4 md:px-5">
        <h3 className="mb-5 text-lg font-semibold md:text-xl">
          {article.title}
        </h3>

        <p className="flex-1 text-sm leading-relaxed text-[#333]">
          {article.description}
        </p>

        <a
          href={article.link}
          className="mt-8 flex cursor-pointer items-center justify-between border-b border-gray-300 pb-2 pt-3 text-sm font-semibold transition-colors hover:border-black"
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

// ================= FILTER HEADING =================

function FilterHeading({
  title,
  open,
  onClick,
}: {
  title: string;
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full cursor-pointer items-center justify-between py-4 text-base font-medium"
    >
      {title}

      <ChevronDown
        size={17}
        className={`transition-transform duration-300 ${
          open ? "rotate-180" : ""
        }`}
      />
    </button>
  );
}

// ================= MAIN PAGE =================

export default function VehicleShowcasePage() {
  const [availability, setAvailability] = useState<
    "all" | "available" | "sold"
  >("all");

  const [selectedScales, setSelectedScales] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);

  const [sortBy, setSortBy] = useState("featured");
  const [gridColumns, setGridColumns] = useState<2 | 3 | 4>(4);

  const [quickView, setQuickView] = useState<ProductCardItem | null>(null);
  const [addedItems, setAddedItems] = useState<number[]>([]);

  const [availabilityOpen, setAvailabilityOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);
  const [scaleOpen, setScaleOpen] = useState(true);
  const [typeOpen, setTypeOpen] = useState(true);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // ================= FILTER OPTIONS =================

  const scales = ["1/6", "1/7", "1/8", "1/10"];

  const vehicleTypes = [
    "RC Cars",
    "Monster Trucks",
    "Crawlers",
    "Military Vehicles",
  ];

  // ================= PRODUCT COUNTS =================

  const inStockCount = vehicleShowcaseProducts.filter(
    (item) => item.available === true
  ).length;

  const outOfStockCount = vehicleShowcaseProducts.filter(
    (item) => item.available === false
  ).length;

  // ================= ADD TO CART =================

  const handleAddToCart = (id: number) => {
    setAddedItems((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  // ================= SCALE FILTER =================

  const toggleScale = (scale: string) => {
    setSelectedScales((prev) =>
      prev.includes(scale)
        ? prev.filter((item) => item !== scale)
        : [...prev, scale]
    );
  };

  // ================= VEHICLE TYPE FILTER =================

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((item) => item !== type)
        : [...prev, type]
    );
  };

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {
    setAvailability("all");
    setSelectedScales([]);
    setSelectedTypes([]);
    setMinPrice(0);
    setMaxPrice(1000);
    setSortBy("featured");
  };

  // ================= FILTER PRODUCTS =================

  const filteredProducts = useMemo(() => {
    let products = [...vehicleShowcaseProducts] as ShowcaseProduct[];

    if (availability === "available") {
      products = products.filter((item) => item.available === true);
    }

    if (availability === "sold") {
      products = products.filter((item) => item.available === false);
    }

    products = products.filter(
      (item) => item.price >= minPrice && item.price <= maxPrice
    );

    if (selectedScales.length > 0) {
      products = products.filter((item) =>
        selectedScales.includes(item.scale)
      );
    }

    if (selectedTypes.length > 0) {
      products = products.filter((item) =>
        selectedTypes.includes(item.vehicleType)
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
    selectedScales,
    selectedTypes,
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
    selectedScales.length +
    selectedTypes.length +
    (minPrice > 0 || maxPrice < 1000 ? 1 : 0);

  return (
    <main className="w-full overflow-hidden bg-[#f7f7f7] pt-40 text-[#292929] md:pt-35">

      {/* ================= PAGE HEADING ================= */}

      <section className="px-4 pb-5 md:px-7">
        <h1 className="text-2xl font-semibold tracking-tight md:text-4xl">
          Vehicle Showcase
        </h1>

        <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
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

      {/* ================= SIDEBAR AND PRODUCTS ================= */}

      <section className="flex items-start gap-4 px-3 pb-16 md:gap-7 md:px-6">

        {/* ================= DESKTOP SIDEBAR ================= */}

        <aside className="hidden w-60 shrink-0 border-r border-[#dedede] pr-6 md:block">

          {/* AVAILABILITY */}

          <div className="border-b border-[#292929] pb-5">
            <FilterHeading
              title="Availability"
              open={availabilityOpen}
              onClick={() => setAvailabilityOpen(!availabilityOpen)}
            />

            {availabilityOpen && (
              <div className="pb-3">
                <button
                  type="button"
                  onClick={() => setAvailability("all")}
                  className="mb-4 cursor-pointer text-sm underline underline-offset-4 hover:text-gray-500"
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
                      className="h-4 w-4 cursor-pointer accent-black"
                    />
                    <span>
                      In stock
                      <span className="ml-1 text-gray-400">
                        ({inStockCount})
                      </span>
                    </span>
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
                      className="h-4 w-4 cursor-pointer accent-black"
                    />
                    <span>
                      Out of stock
                      <span className="ml-1 text-gray-400">
                        ({outOfStockCount})
                      </span>
                    </span>
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* PRICE */}

          <div className="border-b border-[#292929] py-4">
            <FilterHeading
              title="Price"
              open={priceOpen}
              onClick={() => setPriceOpen(!priceOpen)}
            />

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
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      setMinPrice(Math.min(value, maxPrice));
                    }}
                    className="pointer-events-none absolute top-0 h-5 w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
                  />

                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={maxPrice}
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      setMaxPrice(Math.max(value, minPrice));
                    }}
                    className="pointer-events-none absolute top-0 h-5 w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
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

          {/* SCALE */}

          <div className="border-b border-[#292929]">
            <FilterHeading
              title="Scale"
              open={scaleOpen}
              onClick={() => setScaleOpen(!scaleOpen)}
            />

            {scaleOpen && (
              <div className="pb-5">
                <button
                  type="button"
                  onClick={() => setSelectedScales([])}
                  className="mb-4 cursor-pointer text-xs text-gray-500 underline underline-offset-2"
                >
                  CLEAR SELECTION
                </button>

                <div className="flex flex-col gap-4 text-sm text-gray-700">
                  {scales.map((scale) => (
                    <label
                      key={scale}
                      className="flex cursor-pointer items-center gap-2"
                    >
                      <input
                        type="checkbox"
                        checked={selectedScales.includes(scale)}
                        onChange={() => toggleScale(scale)}
                        className="h-4 w-4 cursor-pointer accent-black"
                      />
                      <span>{scale}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* VEHICLE TYPE */}

          <div className="border-b border-[#292929]">
            <FilterHeading
              title="Vehicle Type"
              open={typeOpen}
              onClick={() => setTypeOpen(!typeOpen)}
            />

            {typeOpen && (
              <div className="pb-5">
                <button
                  type="button"
                  onClick={() => setSelectedTypes([])}
                  className="mb-4 cursor-pointer text-xs text-gray-500 underline underline-offset-2"
                >
                  CLEAR SELECTION
                </button>

                <div className="flex max-h-72 flex-col gap-4 overflow-y-auto pr-1 text-sm text-gray-700">
                  {vehicleTypes.map((type) => (
                    <label
                      key={type}
                      className="flex cursor-pointer items-center gap-2"
                    >
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type)}
                        onChange={() => toggleType(type)}
                        className="h-4 w-4 cursor-pointer accent-black"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 cursor-pointer text-sm underline underline-offset-4 transition-colors hover:text-gray-500"
          >
            Clear all filters
          </button>
        </aside>

        {/* ================= PRODUCT LISTING ================= */}

        <div className="min-w-0 flex-1">

          {/* SORT + GRID CONTROLS */}

          <div className="mb-5">
            <div className="flex items-center justify-between gap-3">

              {/* DESKTOP SORT */}

              <div className="relative hidden sm:block">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="h-[39px] w-[190px] cursor-pointer appearance-none border border-[#292929] bg-transparent px-4 pr-9 text-[11px] font-semibold tracking-[2px] text-[#292929] outline-none"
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

              {/* MOBILE FILTER BUTTON */}

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="flex h-[39px] w-full cursor-pointer items-center justify-center gap-2 bg-[#292929] px-3 text-[11px] font-semibold tracking-[1.5px] text-[#d5f000] sm:hidden"
              >
                <SlidersHorizontal size={15} />
                FILTER AND SORT
              </button>

              {/* GRID BUTTONS */}

              <div className="hidden items-center gap-4 text-[#292929] sm:flex">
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

          {/* PRODUCT GRID */}

          <div
            className={`grid ${gridClass} gap-x-3 gap-y-7 md:gap-x-5 md:gap-y-9`}
          >
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={`${product.id}-${index}`}
                product={product}
                variant="catalog"
              />
            ))}
          </div>

          {/* NO PRODUCTS */}

          {filteredProducts.length === 0 && (
            <div className="py-20 text-center">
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

      {/* ================= MOBILE FILTER DRAWER ================= */}

      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/50 md:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="absolute right-0 top-0 flex h-full w-[88%] max-w-[380px] flex-col bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* DRAWER HEADER */}

            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-5">
              <h2 className="text-lg font-semibold">
                Filter and Sort
              </h2>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 cursor-pointer items-center justify-center"
              >
                <X size={22} />
              </button>
            </div>

            {/* DRAWER CONTENT */}

            <div className="flex-1 overflow-y-auto px-5">

              {/* MOBILE SORT */}

              <div className="border-b border-[#292929] py-5">
                <p className="mb-3 text-sm font-semibold">
                  Sort by
                </p>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                    className="h-11 w-full cursor-pointer appearance-none border border-gray-300 bg-white px-3 pr-9 text-sm outline-none"
                  >
                    <option value="featured">Featured</option>
                    <option value="name">Alphabetically, A-Z</option>
                    <option value="price-low">Price, low to high</option>
                    <option value="price-high">Price, high to low</option>
                  </select>

                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                  />
                </div>
              </div>

              {/* AVAILABILITY */}

              <div className="border-b border-[#292929] pb-5">
                <FilterHeading
                  title="Availability"
                  open={availabilityOpen}
                  onClick={() => setAvailabilityOpen(!availabilityOpen)}
                />

                {availabilityOpen && (
                  <div className="pb-3">
                    <button
                      type="button"
                      onClick={() => setAvailability("all")}
                      className="mb-4 cursor-pointer text-sm underline underline-offset-4"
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
                          className="h-4 w-4 cursor-pointer accent-black"
                        />
                        <span>
                          In stock
                          <span className="ml-1 text-gray-400">
                            ({inStockCount})
                          </span>
                        </span>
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
                          className="h-4 w-4 cursor-pointer accent-black"
                        />
                        <span>
                          Out of stock
                          <span className="ml-1 text-gray-400">
                            ({outOfStockCount})
                          </span>
                        </span>
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {/* PRICE */}

              <div className="border-b border-[#292929] py-4">
                <FilterHeading
                  title="Price"
                  open={priceOpen}
                  onClick={() => setPriceOpen(!priceOpen)}
                />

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
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          setMinPrice(Math.min(value, maxPrice));
                        }}
                        className="pointer-events-none absolute top-0 h-5 w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
                      />

                      <input
                        type="range"
                        min="0"
                        max="1000"
                        step="10"
                        value={maxPrice}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          setMaxPrice(Math.max(value, minPrice));
                        }}
                        className="pointer-events-none absolute top-0 h-5 w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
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

              {/* SCALE */}

              <div className="border-b border-[#292929]">
                <FilterHeading
                  title="Scale"
                  open={scaleOpen}
                  onClick={() => setScaleOpen(!scaleOpen)}
                />

                {scaleOpen && (
                  <div className="pb-5">
                    <button
                      type="button"
                      onClick={() => setSelectedScales([])}
                      className="mb-4 cursor-pointer text-xs text-gray-500 underline underline-offset-2"
                    >
                      CLEAR SELECTION
                    </button>

                    <div className="flex flex-col gap-4 text-sm text-gray-700">
                      {scales.map((scale) => (
                        <label
                          key={scale}
                          className="flex cursor-pointer items-center gap-2"
                        >
                          <input
                            type="checkbox"
                            checked={selectedScales.includes(scale)}
                            onChange={() => toggleScale(scale)}
                            className="h-4 w-4 cursor-pointer accent-black"
                          />
                          <span>{scale}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* VEHICLE TYPE */}

              <div className="border-b border-[#292929]">
                <FilterHeading
                  title="Vehicle Type"
                  open={typeOpen}
                  onClick={() => setTypeOpen(!typeOpen)}
                />

                {typeOpen && (
                  <div className="pb-5">
                    <button
                      type="button"
                      onClick={() => setSelectedTypes([])}
                      className="mb-4 cursor-pointer text-xs text-gray-500 underline underline-offset-2"
                    >
                      CLEAR SELECTION
                    </button>

                    <div className="flex max-h-72 flex-col gap-4 overflow-y-auto pr-1 text-sm text-gray-700">
                      {vehicleTypes.map((type) => (
                        <label
                          key={type}
                          className="flex cursor-pointer items-center gap-2"
                        >
                          <input
                            type="checkbox"
                            checked={selectedTypes.includes(type)}
                            onChange={() => toggleType(type)}
                            className="h-4 w-4 cursor-pointer accent-black"
                          />
                          <span>{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* DRAWER FOOTER */}

            <div className="grid grid-cols-2 gap-3 border-t border-gray-200 bg-white p-4">
              <button
                type="button"
                onClick={clearFilters}
                className="h-12 cursor-pointer border border-[#292929] text-xs font-semibold tracking-wider"
              >
                CLEAR ALL
              </button>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="h-12 cursor-pointer bg-[#292929] text-xs font-semibold tracking-wider text-white"
              >
                VIEW {filteredProducts.length} PRODUCTS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= YOU MAY ALSO LIKE ================= */}

      <section className="px-3 pb-12 pt-8 md:px-7">
        <h2 className="mb-8 text-center text-2xl font-semibold md:text-3xl">
          You May Also Like
        </h2>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-7">
          {recommendedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="catalog"
              onQuickView={(item) => setQuickView(item)}
              onAddToCart={(item) => handleAddToCart(item.id)}
              isAdded={addedItems.includes(product.id)}
            />
          ))}
        </div>
      </section>

      {/* ================= ARTICLES ================= */}

      <section className="px-3 pb-16 pt-5 md:px-7">
        <h2 className="mb-8 text-center text-xl font-semibold uppercase tracking-wide md:text-3xl">
          Check Out Rlaarlo More Article
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-7">
          {vehicleArticles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
            />
          ))}
        </div>
      </section>

      {/* ================= QUICK VIEW MODAL ================= */}

      {quickView && (
        <div
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-black/60 p-4"
          onClick={() => setQuickView(null)}
        >
          <div
            className="relative grid w-full max-w-3xl cursor-default grid-cols-1 gap-6 rounded-lg bg-white p-5 md:grid-cols-2 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickView(null)}
              aria-label="Close quick view"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-gray-100"
            >
              <X size={21} />
            </button>

            <div className="relative aspect-square overflow-hidden rounded-md bg-[#f7f7f7]">
              <Image
                src={quickView.image}
                alt={quickView.name}
                fill
                sizes="(max-width: 768px) 100vw, 375px"
                className="object-contain p-5"
              />
            </div>

            <div className="flex flex-col justify-center pr-5">
              <p className="mb-3 text-xs tracking-widest text-gray-400">
                RLAARLO
              </p>

              <h2 className="text-xl font-semibold leading-relaxed md:text-2xl">
                {quickView.name}
              </h2>

              <div className="mt-3 flex items-center gap-2">
                <span className="text-yellow-400">
                  {"★".repeat(quickView.rating || 0)}
                </span>

                <span className="text-xs text-gray-500">
                  ({quickView.reviews || 0} reviews)
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <span className="text-xl font-semibold">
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
                className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 bg-black py-3 text-xs font-semibold tracking-widest text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-gray-400"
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
