"use client";

import { InputHTMLAttributes } from "react";
import { useQuizValidation } from "@/hooks/useQuizValidation";
import { WarningMessage } from "@/components/ui/WarningMessage";
import { Question } from "@/types/quiz";
import { useQuiz } from "@/hooks/useQuiz";

interface QuizInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  question: Question;
  onChange?: (value: string | number) => void;
}

export function QuizInput({ question, onChange, ...props }: QuizInputProps) {
  const { state, updateAnswer } = useQuiz();
  const validation = useQuizValidation(question);
  const rawValue = state.answers[question.id];
  
  // Convert value to string/number for input element
  const value = rawValue === undefined || rawValue === null 
    ? "" 
    : typeof rawValue === "boolean" 
    ? String(rawValue) 
    : rawValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (question.type === "number") {
      const numValue = e.target.value === "" ? "" : parseFloat(e.target.value);
      if (!isNaN(numValue as number) || numValue === "") {
        updateAnswer(question.id, numValue === "" ? "" : numValue);
        onChange?.(numValue === "" ? "" : numValue);
      }
    } else {
      updateAnswer(question.id, e.target.value);
      onChange?.(e.target.value);
    }
  };

  const handleApplySuggestion = () => {
    if (validation.suggestion !== undefined) {
      updateAnswer(question.id, validation.suggestion);
    }
  };

  return (
    <div className="w-full">
      <label className="block text-base font-semibold mb-3 text-gray-800 dark:text-gray-200">
        {question.label}
        {question.validation?.required && <span className="text-orange-600 ml-1">*</span>}
      </label>
      {question.helpText && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{question.helpText}</p>
      )}
      <input
        type={question.type}
        value={value}
        onChange={handleChange}
        placeholder={question.placeholder}
        className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800 dark:text-white transition-all shadow-sm hover:border-orange-300 dark:hover:border-orange-600"
        {...props}
      />
      {validation.error && (
        <WarningMessage
          type="error"
          message={validation.error}
          suggestion={validation.suggestion}
          onApplySuggestion={validation.suggestion !== undefined ? handleApplySuggestion : undefined}
        />
      )}
      {validation.warning && !validation.error && (
        <WarningMessage type="warning" message={validation.warning} />
      )}
      {validation.educational && !validation.error && !validation.warning && (
        <WarningMessage type="info" message={validation.educational} />
      )}
    </div>
  );
}

