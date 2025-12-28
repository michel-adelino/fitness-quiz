"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { QuizState, QuizAnswers, Unit } from "@/types/quiz";
import { quizConfig } from "@/config/quizConfig";

const STORAGE_KEY = "fitness-quiz-state";

interface QuizContextType {
  state: QuizState;
  updateAnswer: (questionId: string, value: string | number | boolean) => void;
  goToStep: (stepIndex: number) => void;
  nextStep: () => void;
  previousStep: () => void;
  resetQuiz: () => void;
  setUnit: (unit: Unit) => void;
  getProgress: () => number;
  isStepComplete: (stepIndex: number) => boolean;
  canProceed: () => boolean;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

function loadFromLocalStorage(): Partial<QuizState> | null {
  if (typeof window === "undefined") return null;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Error loading quiz state from localStorage:", error);
  }
  return null;
}

function saveToLocalStorage(state: QuizState): void {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Error saving quiz state to localStorage:", error);
  }
}

const initialState: QuizState = {
  answers: {},
  currentStepIndex: 0,
  unit: "metric",
  completed: false,
};

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<QuizState>(() => {
    const saved = loadFromLocalStorage();
    return saved ? { ...initialState, ...saved } : initialState;
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    saveToLocalStorage(state);
  }, [state]);

  const updateAnswer = useCallback((questionId: string, value: string | number | boolean) => {
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: value,
      },
    }));
  }, []);

  const goToStep = useCallback((stepIndex: number) => {
    const maxStep = quizConfig.steps.length - 1;
    const targetStep = Math.max(0, Math.min(stepIndex, maxStep));
    setState((prev) => ({
      ...prev,
      currentStepIndex: targetStep,
    }));
  }, []);

  const nextStep = useCallback(() => {
    setState((prev) => {
      const maxStep = quizConfig.steps.length - 1;
      if (prev.currentStepIndex < maxStep) {
        return {
          ...prev,
          currentStepIndex: prev.currentStepIndex + 1,
        };
      }
      return {
        ...prev,
        completed: true,
      };
    });
  }, []);

  const previousStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStepIndex: Math.max(0, prev.currentStepIndex - 1),
    }));
  }, []);

  const resetQuiz = useCallback(() => {
    setState(initialState);
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const setUnit = useCallback((unit: Unit) => {
    setState((prev) => ({
      ...prev,
      unit,
    }));
  }, []);

  const getProgress = useCallback((): number => {
    const totalSteps = quizConfig.steps.length;
    return Math.round(((state.currentStepIndex + 1) / totalSteps) * 100);
  }, [state.currentStepIndex]);

  const isStepComplete = useCallback(
    (stepIndex: number): boolean => {
      const step = quizConfig.steps[stepIndex];
      if (!step) return false;

      return step.questions.every((question) => {
        // Check if question should be shown
        if (question.condition) {
          const condition = question.condition;
          const answerValue = state.answers[condition.questionId];
          let shouldShow = true;

          switch (condition.operator) {
            case "equals":
              shouldShow = answerValue === condition.value;
              break;
            case "notEquals":
              shouldShow = answerValue !== condition.value;
              break;
            default:
              shouldShow = true;
          }

          if (!shouldShow) return true; // Skip validation for hidden questions
        }

        // Check if required question is answered
        if (question.validation?.required) {
          const answer = state.answers[question.id];
          return answer !== undefined && answer !== null && answer !== "";
        }

        return true;
      });
    },
    [state.answers]
  );

  const canProceed = useCallback((): boolean => {
    return isStepComplete(state.currentStepIndex);
  }, [state.currentStepIndex, isStepComplete]);

  const value: QuizContextType = {
    state,
    updateAnswer,
    goToStep,
    nextStep,
    previousStep,
    resetQuiz,
    setUnit,
    getProgress,
    isStepComplete,
    canProceed,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz(): QuizContextType {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error("useQuiz must be used within a QuizProvider");
  }
  return context;
}

