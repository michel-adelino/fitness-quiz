"use client";

import { CheckoutData } from "@/types/checkout";

interface CheckoutSummaryProps {
  data: CheckoutData;
}

export function CheckoutSummary({ data }: CheckoutSummaryProps) {
  const unitLabel = data.unit === "metric" ? "kg" : "lbs";
  const heightUnit = data.unit === "metric" ? "cm" : "in";

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100 dark:border-gray-700">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl gradient-fitness flex items-center justify-center shadow-lg">
          <span className="text-2xl">📊</span>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Your Results</h3>
      </div>
      <div className="space-y-4">
        {data.bmi && (
          <div className="flex justify-between items-center p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl">
            <span className="text-gray-700 dark:text-gray-300 font-medium">BMI:</span>
            <span className="font-bold text-lg text-orange-600 dark:text-orange-400">
              {data.bmi.toFixed(1)} <span className="text-sm font-normal text-gray-600 dark:text-gray-400">({data.bmiCategory})</span>
            </span>
          </div>
        )}
        {data.currentWeight && (
          <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <span className="text-gray-700 dark:text-gray-300 font-medium">Current Weight:</span>
            <span className="font-bold text-gray-900 dark:text-white">
              {data.currentWeight} {unitLabel}
            </span>
          </div>
        )}
        {data.goalWeight && (
          <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <span className="text-gray-700 dark:text-gray-300 font-medium">Goal Weight:</span>
            <span className="font-bold text-gray-900 dark:text-white">
              {data.goalWeight} {unitLabel}
            </span>
          </div>
        )}
        {data.currentWeight && data.goalWeight && (
          <div className="flex justify-between items-center pt-4 mt-4 border-t-2 border-gray-200 dark:border-gray-700">
            <span className="text-gray-700 dark:text-gray-300 font-semibold text-lg">Weight Goal:</span>
            <span className="font-extrabold text-xl text-orange-600 dark:text-orange-400">
              {data.currentWeight > data.goalWeight ? "Lose" : "Gain"}{" "}
              {Math.abs(data.currentWeight - data.goalWeight).toFixed(1)} {unitLabel}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

