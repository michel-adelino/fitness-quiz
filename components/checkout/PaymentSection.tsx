"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PLANS } from "@/config/plans";
import { CheckoutData, PlanType } from "@/types/checkout";

interface PaymentSectionProps {
  checkoutData: CheckoutData;
  onCheckout: (mode: "subscription" | "payment", priceId: string) => void;
}

export function PaymentSection({ checkoutData, onCheckout }: PaymentSectionProps) {
  const [selectedPlan, setSelectedPlan] = useState<PlanType>(
    checkoutData.selectedPlan || PlanType.BASIC_MONTHLY
  );
  const [paymentMode, setPaymentMode] = useState<"subscription" | "onetime">("subscription");
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      let mode: "subscription" | "payment";
      let priceId: string;

      if (paymentMode === "subscription") {
        mode = "subscription";
        priceId = PLANS[selectedPlan].priceId;
      } else {
        mode = "payment";
        priceId = PLANS[PlanType.ONETIME].priceId;
      }

      onCheckout(mode, priceId);
    } catch (error) {
      console.error("Error initiating checkout:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100 dark:border-gray-700">
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Choose Your Plan
          </h3>
          
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setPaymentMode("subscription")}
              className={`flex-1 p-4 rounded-xl border-2 transition-all shadow-sm ${
                paymentMode === "subscription"
                  ? "border-orange-500 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 shadow-md"
                  : "border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600"
              }`}
            >
              <div className="font-bold text-gray-900 dark:text-white">Subscription</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Monthly billing</div>
            </button>
            <button
              onClick={() => setPaymentMode("onetime")}
              className={`flex-1 p-4 rounded-xl border-2 transition-all shadow-sm ${
                paymentMode === "onetime"
                  ? "border-orange-500 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 shadow-md"
                  : "border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600"
              }`}
            >
              <div className="font-bold text-gray-900 dark:text-white">One-Time</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Single payment</div>
            </button>
          </div>

          {paymentMode === "subscription" && (
            <div className="space-y-3">
              {Object.entries(PLANS)
                .filter(([key]) => key !== PlanType.ONETIME)
                .map(([key, plan]) => (
                  <label
                    key={key}
                    className={`block p-5 rounded-xl border-2 cursor-pointer transition-all shadow-sm ${
                      selectedPlan === key
                        ? "border-orange-500 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 shadow-md"
                        : "border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="plan"
                        value={key}
                        checked={selectedPlan === key}
                        onChange={() => setSelectedPlan(key as PlanType)}
                        className="w-5 h-5 text-orange-600 focus:ring-orange-500 cursor-pointer"
                      />
                      <div className="flex-1">
                        <span className="font-bold text-lg text-gray-900 dark:text-white">{plan.name}</span>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {plan.description}
                        </p>
                      </div>
                    </div>
                  </label>
                ))}
            </div>
          )}

          {paymentMode === "onetime" && (
            <div className="p-5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
              <div className="font-bold text-lg text-gray-900 dark:text-white">
                {PLANS[PlanType.ONETIME].name}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {PLANS[PlanType.ONETIME].description}
              </p>
            </div>
          )}
        </div>

        <Button onClick={handleCheckout} disabled={loading} className="w-full mt-8">
          {loading ? "Processing..." : "Proceed to Checkout →"}
        </Button>
      </div>
    </div>
  );
}

