export enum PlanType {
  BASIC_MONTHLY = "basic_monthly",
  PRO_MONTHLY = "pro_monthly",
  ONETIME = "onetime",
}

export interface CheckoutData {
  bmi?: number;
  bmiCategory?: string;
  currentWeight?: number;
  goalWeight?: number;
  unit: "metric" | "imperial";
  selectedPlan?: PlanType;
  quizAnswers: Record<string, any>;
}

export interface StripeMetadata {
  bmi?: string;
  bmiCategory?: string;
  currentWeight?: string;
  goalWeight?: string;
  unit?: string;
  planTier?: string;
  [key: string]: string | undefined;
}

export interface CheckoutSessionRequest {
  mode: "subscription" | "payment";
  priceId: string;
  metadata?: StripeMetadata;
  successUrl: string;
  cancelUrl: string;
}

