
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { useRouter } from "next/navigation";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

type CartItem = {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
};

function createProductSlug(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    if (!stripe || !elements) return;

    setLoading(true);
    setError("");

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
      },
    });

    if (error) {
      setError(error.message || "Payment failed");
      setLoading(false);
    }
  };

  return (
    <div className="mt-8">
      <h2 className="mb-5 text-xl font-bold">Payment Details</h2>

      <PaymentElement />

      {error && (
        <p className="mt-4 text-sm text-red-600">{error}</p>
      )}

      <button
        type="button"
        onClick={handlePayment}
        disabled={!stripe || !elements || loading}
        className="mt-7 w-full bg-[#5427e8] py-4 text-base font-bold text-white transition hover:bg-[#4020b8] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "PROCESSING..." : "PAY NOW"}
      </button>
    </div>
  );
}

export default function CheckoutPage() {
  const router = useRouter();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const isBuyNow =
      new URLSearchParams(window.location.search).get("mode") === "buy-now";

    let items: CartItem[] = [];

    try {
      if (isBuyNow) {
        const buyNowItem = localStorage.getItem("rlaarlo-buy-now");
        items = buyNowItem ? [JSON.parse(buyNowItem)] : [];
      } else {
        items = JSON.parse(
          localStorage.getItem("rlaarlo-cart") || "[]"
        );
      }
    } catch {
      setError("Unable to read your cart.");
      setLoading(false);
      return;
    }

    items = items.filter(
      (item) =>
        item &&
        typeof item.name === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );

    setCart(items);

    if (items.length === 0) {
      setLoading(false);
      return;
    }

    const checkoutItems = items.map((item) => ({
      slug: createProductSlug(item.name),
      quantity: item.quantity,
    }));

    fetch("/api/create-payment-intent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ items: checkoutItems }),
    })
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Payment setup failed");
        }

        if (!data.clientSecret) {
          throw new Error("Payment setup failed");
        }

        setClientSecret(data.clientSecret);
      })
      .catch((err) => {
        setError(err.message || "Payment setup failed");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f7f7]">
        <p className="text-lg font-semibold">Preparing checkout...</p>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#f7f7f7] px-5 text-center">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>

        <button
          type="button"
          onClick={() => router.push("/rc-cars")}
          className="bg-black px-8 py-4 font-bold text-white transition hover:bg-[#d8f504] hover:text-black"
        >
          CONTINUE SHOPPING
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f7f7] px-4 py-10 mt-14 sm:px-7">
      <div className="mx-auto max-w-3xl rounded-lg bg-white p-5 sm:p-9">
        <h1 className="mb-8 text-3xl font-bold">Checkout</h1>

        <div className="border-b border-gray-200 pb-6">
          {cart.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 bg-[#f7f7f7]">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <p className="font-semibold">{item.name}</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Quantity: {item.quantity}
                  </p>
                </div>
              </div>

              <p className="shrink-0 font-bold">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}

          <div className="mt-5 flex justify-between text-xl font-bold">
            <span>Total</span>
            <span>${subtotal.toFixed(2)} USD</span>
          </div>
        </div>

        {error ? (
          <div className="mt-6">
            <p className="text-red-600">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 bg-black px-6 py-3 font-semibold text-white"
            >
              TRY AGAIN
            </button>
          </div>
        ) : clientSecret ? (
          <Elements
            stripe={stripePromise}
            options={{ clientSecret }}
          >
            <PaymentForm />
          </Elements>
        ) : null}
      </div>
    </main>
  );
}
