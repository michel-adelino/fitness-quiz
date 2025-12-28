"use client";

import { useQuiz } from "@/hooks/useQuiz";
import { Question } from "@/types/quiz";

interface QuizRadioProps {
  question: Question;
}

export function QuizRadio({ question }: QuizRadioProps) {
  const { state, updateAnswer } = useQuiz();
  const value = state.answers[question.id];

  if (!question.options) {
    return null;
  }

  return (
    <div className="w-full">
      <label className="block text-base font-semibold mb-4 text-gray-800 dark:text-gray-200">
        {question.label}
        {question.validation?.required && <span className="text-orange-600 ml-1">*</span>}
      </label>
      <div className="space-y-3">
        {question.options.map((option) => (
          <label
            key={option.value}
            className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all shadow-sm ${
              value === option.value
                ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20 shadow-md"
                : "border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600 hover:bg-orange-50/50 dark:hover:bg-orange-900/10"
            }`}
          >
            <input
              type="radio"
              name={question.id}
              value={option.value}
              checked={value === option.value}
              onChange={() => updateAnswer(question.id, option.value)}
              className="mr-4 w-5 h-5 text-orange-600 focus:ring-orange-500 cursor-pointer"
            />
            <span className="text-gray-800 dark:text-gray-200 font-medium">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

