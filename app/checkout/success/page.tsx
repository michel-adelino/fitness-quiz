"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function CheckoutSuccessPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 px-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-10">
          <div className="mb-6">
            <div className="mx-auto w-20 h-20 gradient-success rounded-full flex items-center justify-center mb-6 shadow-lg">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3">
              Payment Successful!
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Thank you for your purchase. You will receive a confirmation email shortly.
            </p>
          </div>
          <div className="space-y-4">
            <Button onClick={() => router.push("/")} className="w-full">
              Return to Home →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

