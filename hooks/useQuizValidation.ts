"use client";

import { useMemo } from "react";
import { useQuiz } from "./useQuiz";
import {
  calculateBMI,
  getBMICategory,
  validateHeight,
  validateWeight,
  validateGoalWeight,
  getSafeWeightRange,
  cmToInches,
  kgToLbs,
  inchesToCm,
  lbsToKg,
} from "@/lib/quizLogic";
import { Question } from "@/types/quiz";

export interface ValidationResult {
  error?: string;
  warning?: string;
  suggestion?: number;
  message?: string;
  educational?: string;
}

export function useQuizValidation(question: Question) {
  const { state } = useQuiz();

  const validation = useMemo((): ValidationResult => {
    const answer = state.answers[question.id];
    const unit = state.unit;

    // Handle height validation
    if (question.id === "height" && typeof answer === "number" && !isNaN(answer)) {
      const heightValidation = validateHeight(answer, unit);
      if (!heightValidation.valid) {
        return {
          error: heightValidation.message,
        };
      }

      // Educational message
      const safeRange = getSafeWeightRange(answer, unit);
      return {
        educational: `Based on your height, a healthy weight range is approximately ${Math.round(safeRange.min)}-${Math.round(safeRange.max)} ${unit === "metric" ? "kg" : "lbs"}.`,
      };
    }

    // Handle weight validation
    if (question.id === "weight" && typeof answer === "number" && !isNaN(answer)) {
      const weightValidation = validateWeight(answer, unit);
      if (!weightValidation.valid) {
        return {
          error: weightValidation.message,
        };
      }

      // Calculate BMI if height is available
      const height = state.answers.height;
      if (typeof height === "number") {
        const bmi = calculateBMI(height, answer, unit);
        const category = getBMICategory(bmi);
        const categoryMessages: Record<string, string> = {
          underweight: "You're in the underweight range. Consider consulting with a healthcare provider.",
          normal: "You're in a healthy weight range. Great job maintaining your health!",
          overweight: "You're in the overweight range. A balanced approach to nutrition and exercise can help.",
          obese: "You're in the obese range. Consider working with a healthcare provider for a safe weight management plan.",
        };

        return {
          educational: `Your BMI is ${bmi.toFixed(1)} (${category}). ${categoryMessages[category]}`,
        };
      }
    }

    // Handle goal weight validation
    if (question.id === "goal_weight" && typeof answer === "number" && !isNaN(answer)) {
      const currentWeight = state.answers.weight;
      const height = state.answers.height;

      if (typeof currentWeight === "number" && typeof height === "number") {
        const goalValidation = validateGoalWeight(currentWeight, answer, height, unit);
        
        if (!goalValidation.valid) {
          return {
            error: goalValidation.message,
            suggestion: goalValidation.suggestion,
          };
        }

        if (goalValidation.message) {
          return {
            warning: goalValidation.message,
          };
        }

        // Calculate target BMI
        const targetBMI = calculateBMI(height, answer, unit);
        const targetCategory = getBMICategory(targetBMI);
        
        if (targetCategory === "normal") {
          return {
            educational: "This goal weight puts you in a healthy BMI range. A gradual approach (1-2 lbs per week) is recommended.",
          };
        }
      }
    }

    // Generic validation rules
    if (question.validation) {
      const rules = question.validation;

      if (rules.required && (answer === undefined || answer === null || answer === "")) {
        return {
          error: "This field is required",
        };
      }

      if (typeof answer === "number" && !isNaN(answer)) {
        if (rules.min !== undefined && answer < rules.min) {
          return {
            error: `Value must be at least ${rules.min}`,
            suggestion: rules.min,
          };
        }

        if (rules.max !== undefined && answer > rules.max) {
          return {
            error: `Value must be at most ${rules.max}`,
            suggestion: rules.max,
          };
        }
      }

      if (rules.custom && answer !== undefined && answer !== null && answer !== "") {
        const customError = rules.custom(answer);
        if (customError) {
          return {
            error: customError,
          };
        }
      }
    }

    return {};
  }, [question, state.answers, state.unit]);

  return validation;
}

