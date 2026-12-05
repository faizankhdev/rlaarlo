
"use client";

import * as React from "react";
import Image from "next/image";
import { X } from "lucide-react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
} from "@/components/ui/drawer";

import { recommendedProducts } from "@/constant/drawer-Data";

type CartDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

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
      <DrawerContent className="fixed right-0 top-0 z-[100] h-[100dvh] w-full max-w-none overflow-hidden rounded-none border-l border-gray-300 bg-white p-0 sm:w-[700px]">
        <DrawerClose className="absolute right-3 top-3 z-30 rounded-full bg-gray-100 p-2 transition-colors hover:bg-gray-200 sm:right-4 sm:top-4">
          <X size={20} />
        </DrawerClose>

        <div className="grid h-full min-h-0 grid-cols-1 grid-rows-[38%_62%] overflow-hidden sm:grid-cols-[45%_55%] sm:grid-rows-1">

          {/* Cart Section */}
          <div className="order-1 flex min-h-0 flex-col overflow-hidden bg-[#f8f8f8] sm:order-2">
            <div className="shrink-0 px-4 pb-4 pt-6 sm:px-7 sm:pb-6 sm:pt-8">
              <h2 className="border-b border-gray-300 pb-3 text-[12px] font-bold tracking-[2px] text-black sm:pb-4 sm:text-[15px] sm:tracking-[3px]">
                CART
              </h2>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center px-4 pb-5 text-center sm:px-6">
              <h3 className="text-[16px] font-bold text-[#292929] sm:text-[20px]">
                Your cart is currently empty
              </h3>

              <a
                href="/collections/rc-cars-trucks"
                className="mt-5 border border-black px-5 py-3 text-center text-[10px] font-bold tracking-[2px] text-black transition-colors hover:bg-black hover:text-white sm:mt-7 sm:px-7 sm:text-[13px] sm:tracking-[3px]"
              >
                ALL RC CAR PARTS
              </a>
            </div>
          </div>

          {/* Recommended Products */}
          <div className="order-2 flex min-h-0 flex-col overflow-hidden border-t border-gray-300 bg-white sm:order-1 sm:border-r sm:border-t-0">
            <div className="shrink-0 px-4 pb-4 pt-5 sm:px-6 sm:pb-6 sm:pt-8">
              <h2 className="text-[12px] font-bold tracking-[2px] text-black sm:text-[15px] sm:tracking-[3px]">
                YOU MAY ALSO LIKE
              </h2>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-5 sm:px-6 sm:pb-6">
              <div className="flex flex-col gap-5 sm:gap-8">
                {recommendedProducts.map((product, index) => (
                  <div
                    key={index}
                    className="flex w-full items-start gap-3"
                  >
                    {/* Product Image */}
                    <div className="relative h-[65px] w-[65px] shrink-0 bg-gray-100 sm:h-[70px] sm:w-[70px]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 65px, 70px"
                        className="object-contain"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-[9px] tracking-wider text-gray-500 sm:text-[10px]">
                        RLAARLO
                      </p>

                      <h3 className="mt-1 text-[11px] leading-4 text-black sm:text-[13px] sm:leading-5">
                        {product.name}
                      </h3>

                      <div className="mt-2 text-[11px] text-black sm:mt-3 sm:text-[13px]">
                        <span className="mr-2 text-gray-500 line-through">
                          ${product.oldPrice} USD
                        </span>

                        <p className="mt-1">
                          ${product.price} USD
                        </p>
                      </div>

                      <button
                        type="button"
                        className="mt-3 w-fit border-b border-black pb-1 text-[9px] font-bold tracking-[1.5px] text-black sm:mt-4 sm:text-[10px] sm:tracking-[2px]"
                      >
                        ADD TO CART →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </DrawerContent>
    </Drawer>
  );
}
