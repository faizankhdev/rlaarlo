
"use client";

import * as React from "react";
import Image from "next/image";
import { X, Plus, Minus, Trash2 } from "lucide-react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
} from "@/components/ui/drawer";

import { recommendedProducts } from "@/constant/drawer-Data";

type CartItem = {
  id: number;
  name: string;
  image: string;
  price: number | string;
  oldPrice?: number | string;
  quantity: number;
  slug?: string;
  [key: string]: unknown;
};

type CartDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const CART_KEY = "rlaarlo-cart";

export default function CartDrawer({
  open,
  onOpenChange,
}: CartDrawerProps) {
  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);

  const loadCart = React.useCallback(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      const parsedCart = savedCart ? JSON.parse(savedCart) : [];

      setCartItems(Array.isArray(parsedCart) ? parsedCart : []);
    } catch {
      setCartItems([]);
    }
  }, []);

  React.useEffect(() => {
    if (open) {
      loadCart();
    }
  }, [open, loadCart]);

  React.useEffect(() => {
    const handleCartUpdate = () => loadCart();

    window.addEventListener("cart-updated", handleCartUpdate);
    window.addEventListener("storage", handleCartUpdate);

    return () => {
      window.removeEventListener("cart-updated", handleCartUpdate);
      window.removeEventListener("storage", handleCartUpdate);
    };
  }, [loadCart]);

  const saveCart = (updatedCart: CartItem[]) => {
    localStorage.setItem(CART_KEY, JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    window.dispatchEvent(new Event("cart-updated"));
  };

  const updateQuantity = (index: number, change: number) => {
    const updatedCart = [...cartItems];
    const newQuantity = updatedCart[index].quantity + change;

    if (newQuantity <= 0) {
      updatedCart.splice(index, 1);
    } else {
      updatedCart[index] = {
        ...updatedCart[index],
        quantity: newQuantity,
      };
    }

    saveCart(updatedCart);
  };

  const removeItem = (index: number) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    saveCart(updatedCart);
  };

  const createSlug = (name: string) =>
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const addRecommendedProduct = (
    product: (typeof recommendedProducts)[number]
  ) => {
    const slug = createSlug(product.name);
    const updatedCart = [...cartItems];

    const existingIndex = updatedCart.findIndex(
      (item) => (item.slug || createSlug(item.name)) === slug
    );

    if (existingIndex !== -1) {
      updatedCart[existingIndex] = {
        ...updatedCart[existingIndex],
        quantity: (updatedCart[existingIndex].quantity || 1) + 1,
      };
    } else {
      updatedCart.push({
        ...product,
        id: "id" in product ? Number(product.id) : Date.now(),
        price: Number(product.price),
        oldPrice:
          product.oldPrice !== undefined
            ? Number(product.oldPrice)
            : undefined,
        slug,
        quantity: 1,
      });
    }

    saveCart(updatedCart);
  };

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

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
                CART ({totalItems})
              </h2>
            </div>

            {cartItems.length === 0 ? (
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
            ) : (
              <>
                <div className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-6">
                  <div className="flex flex-col gap-4">
                    {cartItems.map((item, index) => (
                      <div
                        key={`${item.slug || item.id}-${index}`}
                        className="flex items-start gap-3 border-b border-gray-200 pb-4"
                      >
                        <div className="relative h-[65px] w-[65px] shrink-0 bg-white sm:h-[75px] sm:w-[75px]">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="75px"
                            className="object-contain"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-[11px] leading-4 text-black sm:text-[13px] sm:leading-5">
                            {item.name}
                          </h3>

                          <p className="mt-1 text-[11px] font-medium text-black sm:text-[13px]">
                            ${Number(item.price).toFixed(2)} USD
                          </p>

                          <div className="mt-2 flex items-center gap-3">
                            <div className="flex items-center border border-gray-300">
                              <button
                                type="button"
                                onClick={() => updateQuantity(index, -1)}
                                className="p-1.5 text-black hover:bg-gray-200"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={12} />
                              </button>

                              <span className="min-w-7 text-center text-[11px] text-black">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() => updateQuantity(index, 1)}
                                className="p-1.5 text-black hover:bg-gray-200"
                                aria-label="Increase quantity"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(index)}
                              className="text-gray-500 transition-colors hover:text-red-600"
                              aria-label="Remove product"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>

                        <p className="shrink-0 text-[11px] font-semibold text-black sm:text-[13px]">
                          ${(Number(item.price) * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 border-t border-gray-300 px-4 py-4 sm:px-7 sm:py-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold tracking-wider text-black sm:text-sm">
                      SUBTOTAL
                    </span>

                    <span className="text-[14px] font-bold text-black sm:text-base">
                      ${subtotal.toFixed(2)} USD
                    </span>
                  </div>

                  <p className="mt-2 text-[10px] text-gray-500 sm:text-[11px]">
                    Shipping and taxes calculated at checkout.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      onOpenChange(false);
                      window.location.href = "/checkout";
                    }}
                    className="mt-4 w-full bg-black py-3 text-[11px] font-bold tracking-[2px] text-white transition-colors hover:bg-[#29252d] sm:text-[12px]"
                  >
                    CHECK OUT
                  </button>
                </div>
              </>
            )}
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
                    <div className="relative h-[65px] w-[65px] shrink-0 bg-gray-100 sm:h-[70px] sm:w-[70px]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 65px, 70px"
                        className="object-contain"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-[9px] tracking-wider text-gray-500 sm:text-[10px]">
                        RLAARLO
                      </p>

                      <h3 className="mt-1 text-[11px] leading-4 text-black sm:text-[13px] sm:leading-5">
                        {product.name}
                      </h3>

                      <div className="mt-2 text-[11px] text-black sm:mt-3 sm:text-[13px]">
                        {"oldPrice" in product &&
                          product.oldPrice !== undefined && (
                            <span className="mr-2 text-gray-500 line-through">
                              ${Number(product.oldPrice).toFixed(2)} USD
                            </span>
                          )}

                        <p className="mt-1">
                          ${Number(product.price).toFixed(2)} USD
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => addRecommendedProduct(product)}
                        className="mt-3 w-fit border-b border-black pb-1 text-[9px] font-bold tracking-[1.5px] text-black transition-colors hover:text-gray-500 sm:mt-4 sm:text-[10px] sm:tracking-[2px]"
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
