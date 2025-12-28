"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { PaymentSection } from "@/components/checkout/PaymentSection";
import { CheckoutData, StripeMetadata } from "@/types/checkout";
import { getBMICategory } from "@/lib/quizLogic";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Extract data from query params
    const bmi = searchParams.get("bmi");
    const bmiCategory = searchParams.get("bmiCategory");
    const currentWeight = searchParams.get("currentWeight");
    const goalWeight = searchParams.get("goalWeight");
    const unit = searchParams.get("unit") as "metric" | "imperial" | null;
    const plan = searchParams.get("plan");
    const answersJson = searchParams.get("answers");

    if (!unit) {
      router.push("/");
      return;
    }

    let answers: Record<string, any> = {};
    try {
      if (answersJson) {
        answers = JSON.parse(answersJson);
      }
    } catch (error) {
      console.error("Error parsing answers:", error);
    }

    setCheckoutData({
      bmi: bmi ? parseFloat(bmi) : undefined,
      bmiCategory: bmiCategory || undefined,
      currentWeight: currentWeight ? parseFloat(currentWeight) : undefined,
      goalWeight: goalWeight ? parseFloat(goalWeight) : undefined,
      unit,
      selectedPlan: plan as any,
      quizAnswers: answers,
    });

    setLoading(false);
  }, [searchParams, router]);

  const handleCheckout = async (mode: "subscription" | "payment", priceId: string) => {
    if (!checkoutData) return;

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || window.location.origin;
    const successUrl = `${baseUrl}/checkout/success`;
    const cancelUrl = `${baseUrl}/checkout`;

    const metadata: StripeMetadata = {
      bmi: checkoutData.bmi?.toFixed(1),
      bmiCategory: checkoutData.bmiCategory,
      currentWeight: checkoutData.currentWeight?.toString(),
      goalWeight: checkoutData.goalWeight?.toString(),
      unit: checkoutData.unit,
      planTier: checkoutData.selectedPlan,
    };

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode,
          priceId,
          metadata,
          successUrl,
          cancelUrl,
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("No checkout URL returned:", data);
        alert("Failed to create checkout session. Please try again.");
      }
    } catch (error) {
      console.error("Error creating checkout session:", error);
      alert("An error occurred. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading checkout...</p>
        </div>
      </div>
    );
  }

  if (!checkoutData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">No checkout data found.</p>
          <button
            onClick={() => router.push("/")}
            className="text-blue-600 hover:underline"
          >
            Return to Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-8 md:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Complete Your Purchase
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Review your results and choose your plan
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <div>
            <CheckoutSummary data={checkoutData} />
          </div>
          <div>
            <PaymentSection checkoutData={checkoutData} onCheckout={handleCheckout} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading checkout...</p>
          </div>
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}

