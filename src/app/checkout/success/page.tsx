
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadStripe } from "@stripe/stripe-js";
import { Check } from "lucide-react";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

export default function PaymentSuccessPage() {
  const [status, setStatus] = useState("verifying");

  useEffect(() => {
    const verifyPayment = async () => {
      const params = new URLSearchParams(window.location.search);
      const clientSecret = params.get("payment_intent_client_secret");

      if (!clientSecret) {
        setStatus("failed");
        return;
      }

      try {
        const stripe = await stripePromise;

        if (!stripe) {
          setStatus("failed");
          return;
        }

        const { paymentIntent } =
          await stripe.retrievePaymentIntent(clientSecret);

        if (paymentIntent?.status === "succeeded") {
          const isBuyNow = params.get("mode") === "buy-now";

          if (isBuyNow) {
            localStorage.removeItem("rlaarlo-buy-now");
          } else {
            localStorage.removeItem("rlaarlo-cart");
          }

          setStatus("success");
        } else {
          setStatus("failed");
        }
      } catch {
        setStatus("failed");
      }
    };

    verifyPayment();
  }, []);

  if (status === "verifying") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f7f7]">
        <p className="text-lg font-semibold">
          Verifying your payment...
        </p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f7f7f7] px-5 text-center">
      {status === "success" ? (
        <>
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-700">
            <Check size={42} />
          </div>

          <h1 className="mt-6 text-3xl font-bold">
            Payment Successful!
          </h1>

          <p className="mt-3 text-gray-600">
            Thank you for your order. Your payment has been received.
          </p>

          <Link
            href="/rc-cars"
            className="mt-8 bg-black px-9 py-4 font-bold text-white transition hover:bg-[#d8f504] hover:text-black"
          >
            CONTINUE SHOPPING
          </Link>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold">
            Payment Not Confirmed
          </h1>

          <p className="mt-3 text-gray-600">
            Your payment could not be confirmed. Please try again.
          </p>

          <Link
            href="/checkout"
            className="mt-8 bg-black px-9 py-4 font-bold text-white"
          >
            BACK TO CHECKOUT
          </Link>
        </>
      )}
    </main>
  );
}
