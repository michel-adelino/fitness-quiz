import { NextRequest, NextResponse } from "next/server";
import { createCheckoutSession } from "@/lib/stripe";
import { StripeMetadata } from "@/types/checkout";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { mode, priceId, metadata, successUrl, cancelUrl } = body;

    if (!mode || !priceId || !successUrl || !cancelUrl) {
      return NextResponse.json(
        { error: "Missing required fields: mode, priceId, successUrl, cancelUrl" },
        { status: 400 }
      );
    }

    if (mode !== "subscription" && mode !== "payment") {
      return NextResponse.json(
        { error: "Mode must be 'subscription' or 'payment'" },
        { status: 400 }
      );
    }

    const session = await createCheckoutSession({
      mode,
      priceId,
      metadata: metadata as StripeMetadata,
      successUrl,
      cancelUrl,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Error creating checkout session:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create checkout session" },
      { status: 500 }
    );
  }
}

