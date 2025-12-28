"use client";

import { useQuiz } from "@/hooks/useQuiz";
import { quizConfig } from "@/config/quizConfig";
import { Button } from "@/components/ui/Button";

interface NavigationButtonsProps {
  onComplete?: () => void;
}

export function NavigationButtons({ onComplete }: NavigationButtonsProps) {
  const { state, nextStep, previousStep, canProceed } = useQuiz();
  const isFirstStep = state.currentStepIndex === 0;
  const isLastStep = state.currentStepIndex === quizConfig.steps.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onComplete?.();
    } else {
      nextStep();
    }
  };

  return (
    <div className="flex gap-4 justify-between mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
      <Button
        variant="outline"
        onClick={previousStep}
        disabled={isFirstStep}
        className={isFirstStep ? "opacity-50 cursor-not-allowed" : "flex-1 max-w-[200px]"}
      >
        ← Back
      </Button>
      <Button
        onClick={handleNext}
        disabled={!canProceed()}
        className={`flex-1 max-w-[200px] ${!canProceed() ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        {isLastStep ? "Complete →" : "Next →"}
      </Button>
    </div>
  );
}

