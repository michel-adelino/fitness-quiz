"use client";

import { QuizProvider } from "@/hooks/useQuiz";
import { ProgressBar } from "./ProgressBar";
import { StepContainer } from "./StepContainer";
import { QuizInput } from "./QuizInput";
import { QuizRadio } from "./QuizRadio";
import { QuizSelect } from "./QuizSelect";
import { QuizToggle } from "./QuizToggle";
import { NavigationButtons } from "./NavigationButtons";
import { getVisibleQuestions } from "@/lib/quizLogic";
import { quizConfig } from "@/config/quizConfig";
import { useQuiz } from "@/hooks/useQuiz";
import { useRouter } from "next/navigation";
import { useExitIntent } from "@/hooks/useExitIntent";
import { Modal } from "@/components/ui/Modal";
import { calculateBMI, getBMICategory } from "@/lib/quizLogic";
import { getRecommendedPlan } from "@/config/plans";

function QuizContent() {
  const { state } = useQuiz();
  const router = useRouter();
  const { showModal, handleContinue, handleSaveAndExit } = useExitIntent();
  const currentStep = quizConfig.steps[state.currentStepIndex];

  if (!currentStep) {
    return null;
  }

  const visibleQuestions = getVisibleQuestions(currentStep, state.answers);

  const handleComplete = () => {
    // Calculate final results
    const height = state.answers.height as number;
    const weight = state.answers.weight as number;
    const goalWeight = state.answers.goal_weight as number;

    let bmi: number | undefined;
    let bmiCategory: string | undefined;

    if (height && weight) {
      bmi = calculateBMI(height, weight, state.unit);
      bmiCategory = getBMICategory(bmi);
    }

    const recommendedPlan = getRecommendedPlan(bmi, goalWeight, weight);

    // Build query params
    const params = new URLSearchParams();
    params.set("bmi", bmi?.toFixed(1) || "");
    params.set("bmiCategory", bmiCategory || "");
    params.set("currentWeight", weight?.toString() || "");
    params.set("goalWeight", goalWeight?.toString() || "");
    params.set("unit", state.unit);
    params.set("plan", recommendedPlan);
    params.set("answers", JSON.stringify(state.answers));

    router.push(`/checkout?${params.toString()}`);
  };

  return (
    <div className="w-full">
      <ProgressBar />
      
      <StepContainer stepId={currentStep.id}>
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3 text-gray-900 dark:text-white">
            {currentStep.title}
          </h2>
          <div className="w-20 h-1 gradient-fitness rounded-full"></div>
        </div>

        <div className="space-y-6">
          {visibleQuestions.map((question) => (
            <div key={question.id}>
              {question.unitToggle && (
                <QuizToggle
                  questionId={question.id}
                />
              )}
              {question.type === "text" || question.type === "number" ? (
                <QuizInput question={question} />
              ) : question.type === "radio" ? (
                <QuizRadio question={question} />
              ) : question.type === "select" ? (
                <QuizSelect question={question} />
              ) : null}
            </div>
          ))}
        </div>

        <NavigationButtons onComplete={handleComplete} />
      </StepContainer>

      <Modal
        isOpen={showModal}
        onClose={handleContinue}
        title="Don't lose your progress!"
        primaryAction={{
          label: "Continue Quiz",
          onClick: handleContinue,
        }}
        secondaryAction={{
          label: "Save & Exit",
          onClick: handleSaveAndExit,
        }}
      >
        <p className="text-gray-600 dark:text-gray-300">
          You have unsaved progress. Would you like to continue the quiz or save your progress and come back later?
        </p>
      </Modal>
    </div>
  );
}

export function QuizContainer() {
  return (
    <QuizProvider>
      <QuizContent />
    </QuizProvider>
  );
}

