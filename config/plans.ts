import { PlanType } from "@/types/checkout";

export interface PlanConfig {
  priceId: string;
  name: string;
  description: string;
}

export const PLANS: Record<PlanType, PlanConfig> = {
  [PlanType.BASIC_MONTHLY]: {
    priceId: process.env.NEXT_PUBLIC_PRICE_BASIC_MONTHLY || "price_basic_monthly_test",
    name: "Basic Plan",
    description: "Essential fitness guidance",
  },
  [PlanType.PRO_MONTHLY]: {
    priceId: process.env.NEXT_PUBLIC_PRICE_PRO_MONTHLY || "price_pro_monthly_test",
    name: "Pro Plan",
    description: "Advanced coaching and support",
  },
  [PlanType.ONETIME]: {
    priceId: process.env.NEXT_PUBLIC_PRICE_ONETIME || "price_onetime_test",
    name: "One-Time Program",
    description: "Complete program purchase",
  },
};

export function getRecommendedPlan(bmi?: number, goalWeight?: number, currentWeight?: number): PlanType {
  // Simple logic: if BMI is high or goal is aggressive, recommend Pro plan
  if (bmi && bmi > 30) {
    return PlanType.PRO_MONTHLY;
  }
  
  if (currentWeight && goalWeight) {
    const weightDiff = Math.abs(currentWeight - goalWeight);
    const weightDiffPercent = (weightDiff / currentWeight) * 100;
    if (weightDiffPercent > 20) {
      return PlanType.PRO_MONTHLY;
    }
  }
  
  return PlanType.BASIC_MONTHLY;
}

