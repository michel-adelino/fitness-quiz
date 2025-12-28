import Stripe from "stripe";
import { StripeMetadata } from "@/types/checkout";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not set in environment variables");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-12-15.clover",
  typescript: true,
});

export interface CreateCheckoutSessionParams {
  mode: "subscription" | "payment";
  priceId: string;
  metadata?: StripeMetadata;
  successUrl: string;
  cancelUrl: string;
}

export async function createCheckoutSession({
  mode,
  priceId,
  metadata,
  successUrl,
  cancelUrl,
}: CreateCheckoutSessionParams): Promise<Stripe.Checkout.Session> {
  // Filter out undefined values from metadata to match Stripe's type requirements
  const filteredMetadata: Record<string, string> = {};
  if (metadata) {
    Object.entries(metadata).forEach(([key, value]) => {
      if (value !== undefined) {
        filteredMetadata[key] = value;
      }
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode,
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    metadata: filteredMetadata,
    success_url: successUrl,
    cancel_url: cancelUrl,
    payment_method_types: ["card"],
  });

  return session;
}

