
"use client";

import * as React from "react";
import Image from "next/image";
import { X } from "lucide-react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
} from "@/components/ui/drawer";

type CartDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const recommendedProducts = [
  {
    name: "1/8 4WD Buggy Dragon Scale Knight | DSK KIT",
    image: "/images/drawerimages/image1.webp",
    price: "499.99",
    oldPrice: "549.99",
  },
  {
    name: "1/8 4WD Buggy Dragon Scale Knight | DSK Roller",
    image: "/images/drawerimages/image2.webp",
    price: "399.99",
    oldPrice: "449.99",
  },
  {
    name: "1/8 4WD Brushless RTR Buggy Dragon Scale Knight",
    image: "/images/homepageimages/image3.webp",
    price: "499.99",
    oldPrice: "549.99",
  },
  {
    name: "1/8 4WD Buggy Dragon Scale Knight | DSK KIT",
    image: "/images/drawerimages/image4.webp",
    price: "499.99",
    oldPrice: "549.99",
  },
  {
    name: "1/8 4WD Buggy Dragon Scale Knight | DSK Roller",
    image: "/images/drawerimages/image5.webp",
    price: "399.99",
    oldPrice: "449.99",
  },
  {
    name: "1/8 4WD Brushless RTR Buggy Dragon Scale Knight",
    image: "/images/drawerimages/image6.webp",
    price: "499.99",
    oldPrice: "549.99",
  },
  {
    name: "1/8 4WD Buggy Dragon Scale Knight | DSK KIT",
    image: "/images/drawerimages/image7.webp",
    price: "499.99",
    oldPrice: "549.99",
  },

];

export default function CartDrawer({
  open,
  onOpenChange,
}: CartDrawerProps) {
  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      showSwipeHandle={false}
      swipeDirection="right"
    >
      <DrawerContent className="fixed right-0 top-0 z-100 h-screen w-full max-w-none rounded-none border-l border-gray-300 bg-white p-0 sm:w-[700px]">
        {/* Close Button */}
        <DrawerClose className="absolute right-4 top-4 z-20 rounded-full bg-gray-100 p-2 hover:bg-gray-200">
          <X size={20} />
        </DrawerClose>

        {/* Drawer Main Layout */}
        <div className="grid h-full grid-cols-[45%_55%] overflow-hidden">

          {/* Left Side: Recommended Products */}
          <div className="flex h-full flex-col overflow-hidden border-r border-gray-300 bg-white">
            <div className="px-6 pb-6 pt-8">
              <h2 className="text-[15px] font-bold tracking-[3px] text-black">
                YOU MAY ALSO LIKE
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-6">
              <div className="flex flex-col gap-8">
                {recommendedProducts.map((product, index) => (
                  <div
                    key={index}
                    className="flex gap-3"
                  >
                    {/* Product Image */}
                    <div className="relative h-[70px] w-[70px] shrink-0 bg-gray-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="70px"
                        className="object-contain"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col">
                      <p className="text-[10px] tracking-wider text-gray-500">
                        RLAARLO
                      </p>

                      <h3 className="mt-1 text-[13px] leading-5 text-black">
                        {product.name}
                      </h3>

                      <div className="mt-3 text-[13px] text-black">
                        <span className="mr-2 text-gray-500 line-through">
                          ${product.oldPrice} USD
                        </span>

                        <p className="mt-1">
                          ${product.price} USD
                        </p>
                      </div>

                      <button className="mt-4 w-fit border-b border-black pb-1 text-[10px] font-bold tracking-[2px] text-black">
                        ADD TO CART →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Cart */}
          <div className="flex h-full flex-col  bg-[#f8f8f8]">
            <div className="px-7 pb-6 pt-8">
              <h2 className="border-b border-gray-300 pb-4 text-[15px] font-bold tracking-[3px] text-black">
                CART
              </h2>
            </div>

            {/* Empty Cart */}
            <div className="flex flex-1 flex-col items-center px-6 text-center">
              <h3 className="text-[20px] font-bold text-[#292929]">
                Your cart is currently empty
              </h3>

              <a
                href="/collections/rc-cars-trucks"
                className="mt-7 border border-black px-7 py-3 text-[13px] font-bold tracking-[3px] text-black transition-colors hover:bg-black hover:text-white"
              >
                ALL RC CAR PARTS
              </a>
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
