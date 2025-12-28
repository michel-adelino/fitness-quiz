"use client";

import { useQuiz } from "@/hooks/useQuiz";
import { Unit } from "@/types/quiz";
import { cmToInches, inchesToCm, kgToLbs, lbsToKg } from "@/lib/quizLogic";

interface QuizToggleProps {
  questionId: string;
}

export function QuizToggle({ questionId }: QuizToggleProps) {
  const { state, setUnit, updateAnswer } = useQuiz();
  const unit = state.unit;

  const handleToggle = () => {
    const newUnit: Unit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);

    // Convert existing values if they exist
    if (questionId === "height" && state.answers.height) {
      const currentHeight = state.answers.height as number;
      const converted = unit === "metric" ? cmToInches(currentHeight) : inchesToCm(currentHeight);
      updateAnswer("height", Math.round(converted * 10) / 10);
    }

    if (questionId === "weight" && state.answers.weight) {
      const currentWeight = state.answers.weight as number;
      const converted = unit === "metric" ? kgToLbs(currentWeight) : lbsToKg(currentWeight);
      updateAnswer("weight", Math.round(converted * 10) / 10);
    }

    if (questionId === "goal_weight" && state.answers.goal_weight) {
      const currentGoal = state.answers.goal_weight as number;
      const converted = unit === "metric" ? kgToLbs(currentGoal) : lbsToKg(currentGoal);
      updateAnswer("goal_weight", Math.round(converted * 10) / 10);
    }
  };

  return (
    <div className="flex items-center gap-4 mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Units:</span>
      <button
        type="button"
        onClick={handleToggle}
        className="relative inline-flex h-10 w-20 items-center rounded-full bg-gray-200 dark:bg-gray-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 shadow-inner"
      >
        <span
          className={`inline-block h-8 w-8 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
            unit === "imperial" ? "translate-x-11" : "translate-x-1"
          }`}
        />
        <span className="absolute left-2 text-xs font-bold text-gray-700 dark:text-gray-300">
          {unit === "metric" ? "kg/cm" : "lbs/in"}
        </span>
      </button>
    </div>
  );
}

