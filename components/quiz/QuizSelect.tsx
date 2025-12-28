"use client";

import { useQuiz } from "@/hooks/useQuiz";
import { Question } from "@/types/quiz";

interface QuizSelectProps {
  question: Question;
}

export function QuizSelect({ question }: QuizSelectProps) {
  const { state, updateAnswer } = useQuiz();
  const value = state.answers[question.id] ?? "";

  if (!question.options) {
    return null;
  }

  return (
    <div className="w-full">
      <label className="block text-base font-semibold mb-3 text-gray-800 dark:text-gray-200">
        {question.label}
        {question.validation?.required && <span className="text-orange-600 ml-1">*</span>}
      </label>
      <select
        value={value}
        onChange={(e) => updateAnswer(question.id, e.target.value)}
        className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800 dark:text-white transition-all shadow-sm hover:border-orange-300 dark:hover:border-orange-600 appearance-none bg-white dark:bg-gray-800"
      >
        <option value="">Select an option</option>
        {question.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

