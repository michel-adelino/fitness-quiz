"use client";

import { useQuiz } from "@/hooks/useQuiz";
import { Question } from "@/types/quiz";
import { CustomSelect } from "@/components/ui/CustomSelect";

interface QuizSelectProps {
  question: Question;
}

export function QuizSelect({ question }: QuizSelectProps) {
  const { state, updateAnswer } = useQuiz();
  const rawValue = state.answers[question.id];
  
  // Convert value to string/number for CustomSelect (handle boolean case)
  const value = rawValue === undefined || rawValue === null 
    ? "" 
    : typeof rawValue === "boolean" 
    ? String(rawValue) 
    : rawValue;

  if (!question.options) {
    return null;
  }

  return (
    <div className="w-full">
      <label className="block text-base font-semibold mb-3 text-gray-800 dark:text-gray-200">
        {question.label}
        {question.validation?.required && <span className="text-orange-600 ml-1">*</span>}
      </label>
      <CustomSelect
        value={value as string | number}
        options={question.options}
        onChange={(newValue) => updateAnswer(question.id, newValue)}
        placeholder="Select an option"
      />
    </div>
  );
}

