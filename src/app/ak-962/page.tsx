
"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import { favoriteProducts } from "@/constant/Home-Data";

import {
  ak962SliderData,
  secondSliderData,
  thirdSliderData,
  slider4Data,
  powertrainData,
} from "@/constant/ak-962Data";

import ImageSlider from "@/components/ak-962/ImageSlider";
import ProductCard from "@/components/products/ProductCard";

// Product Order
const ak962Products = [...favoriteProducts];

[ak962Products[0], ak962Products[1]] = [
  ak962Products[1],
  ak962Products[0],
];


const Page = () => {
  // Fourth Slider State
  const [activeSlider4, setActiveSlider4] = useState(0);

  // Accordion State
  const [activePowertrain, setActivePowertrain] = useState(0);

  // Fourth Slider Functions
  const previousSlider4 = () => {
    setActiveSlider4((current) =>
      current === 0 ? slider4Data.length - 1 : current - 1
    );
  };

  const nextSlider4 = () => {
    setActiveSlider4((current) =>
      current === slider4Data.length - 1 ? 0 : current + 1
    );
  };

  const currentSlider4 = slider4Data[activeSlider4];

  return (
    <div className="w-full overflow-hidden bg-[#f7f7f7]">

      {/* Top Banner Image */}
      <Image
        className="h-auto min-h-52 w-full object-cover sm:min-h-80 lg:h-[680px] lg:min-h-0"
        src="/images/ak-962/image1.webp"
        alt="AK-962 RC Car"
        width={1920}
        height={680}
        priority
      />

      {/* AK-962 Introduction Section */}
      <section className="mt-10 mb-8 min-h-0 w-full px-4 py-6 sm:mt-14 sm:mb-10 sm:px-6 sm:py-8 lg:mt-20 lg:mb-10 lg:min-h-[650px] lg:px-12 lg:py-0">

        <div className="mx-auto grid w-full grid-cols-1 items-center gap-8 lg:min-h-[520px] lg:grid-cols-2 lg:gap-30">

          {/* Left Image */}
          <div className="relative h-72 w-full overflow-hidden sm:h-96 lg:h-[590px]">
            <Image
              src="/images/ak-962/image2.webp"
              alt="Rlaarlo AK-962 RC Car"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="flex min-h-0 flex-col justify-center py-4 sm:py-6 lg:ml-10 lg:min-h-[520px] lg:py-10">

            <h1 className="mb-2 text-3xl font-bold tracking-wide text-[#292929] sm:text-4xl lg:text-[40px]">
              AK-962
            </h1>

            <h2 className="mb-5 text-2xl font-bold leading-tight tracking-wide text-[#292929] sm:mb-6 sm:text-3xl lg:text-[40px]">
              BUILT TO PUSH FURTHER
            </h2>

            {/* First Content */}
            <div className="mb-7">

              <h3 className="relative mb-3 w-fit text-sm font-bold text-[#292929]">
                THREE YEARS IN THE MAKING

                <svg
                  className="absolute -bottom-2 left-0 h-3.5 w-full overflow-visible"
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 11 C25 7 42 3 57 2 L48 10 C62 8 72 4 86 4 C100 4 104 8 116 6 C150 3 180 4 210 5 C240 6 270 5 298 6"
                    fill="none"
                    stroke="#e9b52d"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </h3>

              <p className="max-w-[550px] text-sm leading-relaxed text-[#444444] sm:text-base">
                Born from three years of development, the AK-962
                represents RLAARLO's passion for pushing RC
                performance further, bringing ambitious engineering
                to a full-scale 1/6 speed-run platform.
              </p>
            </div>

            {/* Second Content */}
            <div>

              <h3 className="relative mb-3 w-fit text-sm font-bold text-[#292929]">
                ENGINEERED FOR SPEED. BUILT FOR MORE

                <svg
                  className="absolute -bottom-2 left-0 h-3.5 w-full overflow-visible"
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 11 C35 6 50 3 65 2 L54 10 C70 8 84 4 99 4 C115 4 119 8 132 6 C170 3 205 4 240 5 C265 6 280 5 298 6"
                    fill="none"
                    stroke="#e9b52d"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </h3>

              <p className="max-w-[550px] text-sm leading-relaxed text-[#444444] sm:text-base">
                A rigid carbon-fiber chassis, reinforced 4WD
                drivetrain, and modular powertrain architecture
                come together to deliver a strong foundation for
                high-speed driving, precision tuning, and endless
                possibilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* First Three Product Cards - Reusable */}
      <section className="w-full px-4 pb-10 sm:px-6 sm:pb-14 lg:px-12 lg:pb-16">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {ak962Products.slice(0, 3).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="ak962"
              showQuickView={true}
              showAddToCart={true}
            />
          ))}
        </div>
      </section>

      {/* AK-962 Features Section */}
      <section className="w-full px-4 pb-10 sm:px-6 sm:pb-14 lg:px-12 lg:pb-16">

        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">

          {/* Extreme Speed */}
          <div className="overflow-hidden rounded-2xl bg-[#f1f1f1]">

            <div className="relative aspect-[1.4/1] w-full">
              <Image
                src="/images/ak-962/image3.webp"
                alt="AK-962 Extreme Speed"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            <div className="px-5 pb-7 pt-5 sm:pb-8">
              <h3 className="mb-4 text-lg font-bold tracking-wide text-[#292929] sm:mb-6 sm:text-xl">
                EXTREME SPEED
              </h3>

              <p className="text-sm leading-relaxed text-[#444444] sm:text-[15px] sm:leading-[1.5]">
                Massive 1/6-scale dimensions meet high-output single-
                or dual-4990 brushless power. The AK-962 is built for
                enthusiasts looking to push beyond ordinary speed
                runs and explore a higher level of RC performance.
              </p>
            </div>
          </div>

          {/* Engineered Strength */}
          <div className="overflow-hidden rounded-2xl bg-[#f1f1f1]">

            <div className="relative aspect-[1.4/1] w-full">
              <Image
                src="/images/ak-962/image4.webp"
                alt="AK-962 Engineered Strength"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            <div className="px-5 pb-7 pt-5 sm:pb-8">
              <h3 className="mb-4 text-lg font-bold tracking-wide text-[#292929] sm:mb-6 sm:text-xl">
                ENGINEERED STRENGTH
              </h3>

              <p className="text-sm leading-relaxed text-[#444444] sm:text-[15px] sm:leading-[1.5]">
                A rigid carbon-fiber chassis, hardened steel
                drivetrain, and reinforced suspension form the
                backbone of the AK-962. Every major load-bearing
                system is designed to support the demands of
                large-scale, high-speed driving.
              </p>
            </div>
          </div>

          {/* Built To Tune */}
          <div className="overflow-hidden rounded-2xl bg-[#f1f1f1]">

            <div className="relative aspect-[1.4/1] w-full">
              <Image
                src="/images/ak-962/image5.webp"
                alt="AK-962 Built To Tune"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            <div className="px-5 pb-7 pt-5 sm:pb-8">
              <h3 className="mb-4 text-lg font-bold tracking-wide text-[#292929] sm:mb-6 sm:text-xl">
                BUILT TO TUNE
              </h3>

              <p className="text-sm leading-relaxed text-[#444444] sm:text-[15px] sm:leading-[1.5]">
                Start with a fully assembled RTR or build your own
                speed machine from the Roller platform. With
                flexible motor mounting, gearing, suspension,
                and aero adjustments, the AK-962 gives enthusiasts
                room to make it their own.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* First Slider */}
      <section className="w-full px-4 pb-10 sm:px-6 sm:pb-14 lg:px-12 lg:pb-16">
        <ImageSlider slides={ak962SliderData} />
      </section>

      {/* Modular High-Speed Powertrain Content */}
      <div className="flex flex-col items-center px-4 sm:px-6">

        <h2 className="text-center text-2xl font-bold text-gray-800 sm:text-3xl md:text-4xl">
          MODULAR HIGH-SPEED POWERTRAIN
        </h2>

        <p className="mt-4 w-full max-w-[1000px] text-center text-sm leading-relaxed text-gray-800 sm:text-base">
          From front- or rear-mounted single-motor setups to high-output dual-motor configurations, the AK-962's modular powertrain architecture gives you the freedom to build your way.
        </p>

        <p className="mt-4 w-full max-w-[1000px] text-center text-sm leading-relaxed text-gray-800 sm:text-base">
          Choose your motor layout, fine-tune your gearing, and explore new possibilities for speed and performance—all on one versatile 1/6-scale platform.
        </p>
      </div>

      {/* Second Slider */}
      <section className="mt-10 w-full px-4 pb-10 sm:mt-14 sm:px-6 sm:pb-14 lg:mt-16 lg:px-12 lg:pb-16">
        <ImageSlider slides={secondSliderData} />
      </section>

      {/* Aerodynamics Heading and Cards */}
      <section className="w-full px-4 pb-8 sm:px-6 lg:px-12">

        <h2 className="mb-7 text-center text-2xl font-bold tracking-wide text-[#292929] sm:mb-8 sm:text-3xl lg:text-4xl">
          AERODYNAMICS ENGINEERED FOR SPEED
        </h2>

        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7">

          {/* Shaped For Speed */}
          <div className="rounded-2xl bg-[#f1f1f1] px-5 py-6 sm:px-7 sm:py-7">
            <h3 className="mb-4 text-base font-bold tracking-wide text-[#292929] sm:mb-6 sm:text-lg">
              SHAPED FOR SPEED
            </h3>

            <p className="text-sm leading-relaxed text-[#444444] sm:text-[15px] sm:leading-[1.5]">
              Crafted from 1.5mm polycarbonate, the low-profile body
              features a lowered nose, sculpted airflow channels,
              and dedicated rear aerodynamic elements. Each detail
              is designed to help manage airflow around the car
              and support stability during high-speed runs.
            </p>
          </div>

          {/* Tune Your Aero */}
          <div className="rounded-2xl bg-[#f1f1f1] px-5 py-6 sm:px-7 sm:py-7">
            <h3 className="mb-4 text-base font-bold tracking-wide text-[#292929] sm:mb-6 sm:text-lg">
              TUNE YOUR AERO
            </h3>

            <p className="text-sm leading-relaxed text-[#444444] sm:text-[15px] sm:leading-[1.5]">
              The servo-adjustable rear wing, powered by a dedicated
              11kg-rated servo, allows drivers to fine-tune wing angle
              for different speed-run setups. Explore the balance
              between aerodynamic drag, rear downforce, and
              high-speed stability.
            </p>
          </div>

        </div>
      </section>

      {/* Third Slider */}
      <section className="w-full px-4 pb-10 sm:px-6 sm:pb-14 lg:px-12 lg:pb-16">
        <ImageSlider
          slides={thirdSliderData}
          autoPlay={true}
          interval={4000}
        />
      </section>

      {/* Fourth Slider - Image and Text */}
      <section className="relative w-full overflow-hidden px-14 py-10 sm:px-16 sm:py-12 lg:px-20">

        <div className="mx-auto max-w-[1116px]">

          <div
            key={activeSlider4}
            className="grid grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-2 lg:gap-12"
          >

            {/* Left Image */}
            <div className="relative aspect-[2/1] w-full overflow-hidden bg-[#e5e5e5]">
              <Image
                src={currentSlider4.image}
                alt={currentSlider4.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>

            {/* Right Content */}
            <div className="flex min-h-0 flex-col justify-center px-1 py-2 sm:px-2 lg:min-h-[220px]">

              <h2 className="mb-4 w-full text-xl font-bold leading-tight tracking-wide text-[#292929] sm:mb-5 sm:text-2xl lg:w-120 lg:text-3xl">
                {currentSlider4.title}
              </h2>

              <p className="max-w-[550px] text-sm leading-relaxed text-[#555555] sm:text-base sm:leading-[1.7]">
                {currentSlider4.description}
              </p>
            </div>
          </div>
        </div>

        {/* Previous Button */}
        <button
          type="button"
          onClick={previousSlider4}
          aria-label="Previous slide"
          className="absolute left-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#292929] shadow-md transition-all duration-300 hover:bg-[#292929] hover:text-white sm:left-4 sm:h-11 sm:w-11 lg:left-6"
        >
          <ArrowLeft size={18} />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={nextSlider4}
          aria-label="Next slide"
          className="absolute right-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#292929] shadow-md transition-all duration-300 hover:bg-[#292929] hover:text-white sm:right-4 sm:h-11 sm:w-11 lg:right-6"
        >
          <ArrowRight size={18} />
        </button>

      </section>

      {/* Powertrain Accordion Section */}
      <section className="w-full bg-[#f7f7f7] px-4 py-10 sm:px-8 sm:py-14 lg:px-16 lg:py-16">

        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left Side - Dropdowns */}
          <div className="w-full">

            {powertrainData.map((item, index) => (
              <div
                key={index}
                className="border-b border-[#d1d1d1]"
              >

                {/* Dropdown Heading */}
                <button
                  type="button"
                  onClick={() =>
                    setActivePowertrain(
                      activePowertrain === index ? -1 : index
                    )
                  }
                  aria-expanded={activePowertrain === index}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 py-4 text-left"
                >

                  <h2 className="text-base font-bold leading-tight tracking-wide text-[#292929] sm:text-xl lg:text-[28px]">
                    {item.title}
                  </h2>

                  <ChevronDown
                    size={19}
                    strokeWidth={1.5}
                    className={`shrink-0 transition-transform duration-300 ${
                      activePowertrain === index
                        ? "rotate-180"
                        : "rotate-0"
                    }`}
                  />

                </button>

                {/* Dropdown Description */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                    activePowertrain === index
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >

                  <div className="overflow-hidden">
                    <p className="max-w-[540px] pb-6 pr-3 text-sm leading-relaxed text-[#444444] sm:pb-7 sm:pr-5 sm:text-[15px] sm:leading-[1.6]">
                      {item.description}
                    </p>
                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* Right Side - Single Fixed Image */}
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <Image
              src="/images/ak-962/image6.webp"
              alt="AK-962 Brushless Motor"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain"
            />
          </div>

        </div>
      </section>

      {/* One Platform Section */}
      <section className="flex min-h-0 w-full flex-col items-center justify-center bg-[#f7f7f7] px-4 py-12 text-center sm:px-5 sm:py-16 lg:min-h-[360px]">

        <h2 className="text-2xl font-bold leading-tight tracking-wide text-[#292929] sm:text-3xl lg:text-[40px]">
          ONE PLATFORM
          <br />
          THREE WAYS TO PUSH FURTHER
        </h2>

        <p className="mt-5 max-w-[650px] text-sm leading-relaxed text-[#292929] sm:text-base lg:text-lg">
          Build your own speed machine with the{" "}
          <span className="font-bold">Roller</span>, get started with
          the single-motor RTR, or take on bigger challenges with the
          dual-motor <span className="font-bold">RTR-PRO</span>
        </p>

      </section>

     
    {/* Final Images */}
<div className="flex w-full flex-col">
  {/* First Two Images - Flex Row */}
  <div className="flex w-full flex-row">
    <div className="w-1/2">
      <Image
        src="/images/ak-962/image7.webp"
        alt="AK-962 Image 7"
        width={1000}
        height={600}
        className="h-auto w-full object-cover"
      />
    </div>

    <div className="w-1/2">
      <Image
        src="/images/ak-962/image8.webp"
        alt="AK-962 Image 8"
        width={1000}
        height={600}
        className="h-auto w-full object-cover"
      />
    </div>
  </div>

  {/* Third Image - Below */}
  <div className="w-full">
    <Image
      src="/images/ak-962/image9.webp"
      alt="AK-962 Image 9"
      width={2000}
      height={800}
      className="h-auto w-full object-cover"
    />
  </div>
</div>


    </div>
  );
};

export default Page;
