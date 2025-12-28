"use client";

import { useQuiz } from "@/hooks/useQuiz";
import { quizConfig } from "@/config/quizConfig";

export function ProgressBar() {
  const { state, getProgress } = useQuiz();
  const progress = getProgress();
  const currentStep = state.currentStepIndex + 1;
  const totalSteps = quizConfig.steps.length;

  return (
    <div className="w-full mb-10">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-sm font-bold text-orange-600 dark:text-orange-400">
          {progress}% Complete
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden shadow-inner">
        <div
          className="h-full gradient-fitness transition-all duration-500 ease-out rounded-full shadow-sm"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

