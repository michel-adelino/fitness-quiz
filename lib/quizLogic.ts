import { Question, QuizAnswers, QuizConfig, ConditionalLogic, Unit } from "@/types/quiz";

/**
 * Convert height from cm to inches
 */
export function cmToInches(cm: number): number {
  return cm / 2.54;
}

/**
 * Convert inches to cm
 */
export function inchesToCm(inches: number): number {
  return inches * 2.54;
}

/**
 * Convert weight from kg to lbs
 */
export function kgToLbs(kg: number): number {
  return kg * 2.20462;
}

/**
 * Convert lbs to kg
 */
export function lbsToKg(lbs: number): number {
  return lbs / 2.20462;
}

/**
 * Calculate BMI from height and weight
 * @param height - Height in cm (metric) or inches (imperial)
 * @param weight - Weight in kg (metric) or lbs (imperial)
 * @param unit - Unit system
 */
export function calculateBMI(height: number, weight: number, unit: Unit): number {
  if (unit === "imperial") {
    // BMI = (weight in lbs / (height in inches)^2) * 703
    return (weight / (height * height)) * 703;
  } else {
    // BMI = weight in kg / (height in m)^2
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
  }
}

/**
 * Get BMI category based on BMI value
 */
export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) {
    return "underweight";
  } else if (bmi < 25) {
    return "normal";
  } else if (bmi < 30) {
    return "overweight";
  } else {
    return "obese";
  }
}

/**
 * Validate height range
 */
export function validateHeight(height: number, unit: Unit): { valid: boolean; message?: string } {
  if (unit === "metric") {
    if (height < 50 || height > 250) {
      return {
        valid: false,
        message: "Height should be between 50cm and 250cm. Please enter a realistic value.",
      };
    }
  } else {
    const heightInCm = inchesToCm(height);
    if (heightInCm < 50 || heightInCm > 250) {
      return {
        valid: false,
        message: "Height should be between 20 inches and 98 inches. Please enter a realistic value.",
      };
    }
  }
  return { valid: true };
}

/**
 * Validate weight range
 */
export function validateWeight(weight: number, unit: Unit): { valid: boolean; message?: string } {
  if (unit === "metric") {
    if (weight < 20 || weight > 300) {
      return {
        valid: false,
        message: "Weight should be between 20kg and 300kg. Please enter a realistic value.",
      };
    }
  } else {
    const weightInKg = lbsToKg(weight);
    if (weightInKg < 20 || weightInKg > 300) {
      return {
        valid: false,
        message: "Weight should be between 44lbs and 660lbs. Please enter a realistic value.",
      };
    }
  }
  return { valid: true };
}

/**
 * Get safe weight range based on height
 */
export function getSafeWeightRange(height: number, unit: Unit): { min: number; max: number } {
  // Target BMI range: 18.5 to 24.9
  const minBMI = 18.5;
  const maxBMI = 24.9;

  if (unit === "metric") {
    const heightInMeters = height / 100;
    return {
      min: minBMI * heightInMeters * heightInMeters,
      max: maxBMI * heightInMeters * heightInMeters,
    };
  } else {
    const heightInMeters = inchesToCm(height) / 100;
    const minKg = minBMI * heightInMeters * heightInMeters;
    const maxKg = maxBMI * heightInMeters * heightInMeters;
    return {
      min: kgToLbs(minKg),
      max: kgToLbs(maxKg),
    };
  }
}

/**
 * Validate goal weight against current weight and height
 */
export function validateGoalWeight(
  currentWeight: number,
  goalWeight: number,
  height: number,
  unit: Unit
): { valid: boolean; message?: string; suggestion?: number } {
  const safeRange = getSafeWeightRange(height, unit);
  const weightDiff = Math.abs(currentWeight - goalWeight);
  const weightDiffPercent = (weightDiff / currentWeight) * 100;

  // Check if goal weight is in safe BMI range
  if (goalWeight < safeRange.min || goalWeight > safeRange.max) {
    const suggestion = goalWeight < safeRange.min ? safeRange.min : safeRange.max;
    return {
      valid: false,
      message: `This goal weight may be outside a healthy BMI range. Consider a goal between ${Math.round(safeRange.min)} and ${Math.round(safeRange.max)} ${unit === "metric" ? "kg" : "lbs"}.`,
      suggestion,
    };
  }

  // Check if weight loss/gain is too aggressive (>30% of body weight)
  if (weightDiffPercent > 30) {
    return {
      valid: false,
      message: "This goal represents a significant change. Consider consulting with a healthcare provider for guidance on safe weight management.",
    };
  }

  // Warning for aggressive goals (20-30%)
  if (weightDiffPercent > 20) {
    return {
      valid: true,
      message: "This is an ambitious goal. A gradual approach (1-2% body weight per month) is recommended for sustainable results.",
    };
  }

  return { valid: true };
}

/**
 * Check if a question should be shown based on conditional logic
 */
export function shouldShowQuestion(question: Question, answers: QuizAnswers): boolean {
  if (!question.condition) {
    return true;
  }

  const condition = question.condition;
  const answerValue = answers[condition.questionId];

  if (answerValue === undefined || answerValue === null) {
    return false;
  }

  switch (condition.operator) {
    case "equals":
      return answerValue === condition.value;
    case "notEquals":
      return answerValue !== condition.value;
    case "greaterThan":
      return Number(answerValue) > Number(condition.value);
    case "lessThan":
      return Number(answerValue) < Number(condition.value);
    case "contains":
      return String(answerValue).includes(String(condition.value));
    default:
      return true;
  }
}

/**
 * Get the next step index based on current step and answers
 */
export function getNextStep(
  currentStepIndex: number,
  answers: QuizAnswers,
  config: QuizConfig
): number {
  const currentStep = config.steps[currentStepIndex];
  if (!currentStep) {
    return currentStepIndex;
  }

  // Check if any questions in current step have conditional logic that might affect next steps
  // For now, just return next step
  return currentStepIndex + 1;
}

/**
 * Get all visible questions for a step
 */
export function getVisibleQuestions(step: { questions: Question[] }, answers: QuizAnswers): Question[] {
  return step.questions.filter((question) => shouldShowQuestion(question, answers));
}

