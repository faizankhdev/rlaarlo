import { NextResponse } from "next/server";
import { stripe } from "@/components/lib/stripe";

import {
  vehicleProducts,
  recommendedProducts,
} from "@/constant/Rc-Cars-Data";

import { rcPartsProducts } from "@/constant/Rc-parts-Data";

import {
  vehicleShowcaseProducts,
} from "@/constant/Vehicle-Showcase-Data";

type CheckoutProduct = {
  name: string;
  price: number;
  available?: boolean;
};

function createProductSlug(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const allProducts: CheckoutProduct[] = [
  ...vehicleProducts,
  ...recommendedProducts,
  ...rcPartsProducts,
  ...vehicleShowcaseProducts,
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const items = body.items;

    if (
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 50
    ) {
      return NextResponse.json(
        { error: "Invalid checkout items" },
        { status: 400 }
      );
    }

    let totalAmount = 0;

    for (const item of items) {
      if (!item || typeof item !== "object") {
        return NextResponse.json(
          { error: "Invalid checkout item" },
          { status: 400 }
        );
      }

      const slug = item.slug;
      const quantity = Number(item.quantity);

      if (
        typeof slug !== "string" ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 99
      ) {
        return NextResponse.json(
          { error: "Invalid product or quantity" },
          { status: 400 }
        );
      }

      const product = allProducts.find(
        (product) => createProductSlug(product.name) === slug
      );

      if (
        !product ||
        product.available === false
      ) {
        return NextResponse.json(
          { error: "Product not available" },
          { status: 400 }
        );
      }

      totalAmount += Math.round(product.price * 100) * quantity;
    }

    if (
      !Number.isSafeInteger(totalAmount) ||
      totalAmount < 50
    ) {
      return NextResponse.json(
        { error: "Invalid payment amount" },
        { status: 400 }
      );
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalAmount,
      currency: "usd",
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        item_count: String(items.length),
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("Payment Intent Error:", error);

    return NextResponse.json(
      { error: "Unable to create payment" },
      { status: 500 }
    );
  }
}