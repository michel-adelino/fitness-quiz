export enum QuestionType {
  TEXT = "text",
  NUMBER = "number",
  RADIO = "radio",
  SELECT = "select",
  TOGGLE = "toggle",
}

export type Unit = "metric" | "imperial";

export interface ValidationRule {
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: string;
  custom?: (value: any) => string | null;
}

export interface ConditionalLogic {
  questionId: string;
  operator: "equals" | "notEquals" | "greaterThan" | "lessThan" | "contains";
  value: any;
}

export interface QuestionOption {
  label: string;
  value: string | number;
}

export interface Question {
  id: string;
  type: QuestionType;
  label: string;
  placeholder?: string;
  options?: QuestionOption[];
  validation?: ValidationRule;
  condition?: ConditionalLogic;
  unitToggle?: boolean; // For height/weight questions
  helpText?: string;
}

export interface QuizStep {
  id: string;
  title: string;
  questions: Question[];
}

export interface QuizAnswers {
  [questionId: string]: string | number | boolean;
}

export interface QuizConfig {
  steps: QuizStep[];
  theme?: {
    primaryColor?: string;
    secondaryColor?: string;
    logo?: string;
  };
}

export interface QuizState {
  answers: QuizAnswers;
  currentStepIndex: number;
  unit: Unit;
  completed: boolean;
}

