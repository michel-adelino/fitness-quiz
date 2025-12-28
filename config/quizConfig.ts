import { QuizConfig, QuestionType } from "@/types/quiz";

export const quizConfig: QuizConfig = {
  steps: [
    {
      id: "personal-info",
      title: "Personal Information",
      questions: [
        {
          id: "age",
          type: QuestionType.NUMBER,
          label: "What is your age?",
          placeholder: "Enter your age",
          validation: {
            required: true,
            min: 13,
            max: 120,
          },
        },
        {
          id: "gender",
          type: QuestionType.RADIO,
          label: "What is your gender?",
          options: [
            { label: "Male", value: "male" },
            { label: "Female", value: "female" },
            { label: "Other", value: "other" },
            { label: "Prefer not to say", value: "prefer_not_to_say" },
          ],
          validation: {
            required: true,
          },
        },
      ],
    },
    {
      id: "body-measurements",
      title: "Body Measurements",
      questions: [
        {
          id: "height",
          type: QuestionType.NUMBER,
          label: "What is your height?",
          placeholder: "Enter height",
          unitToggle: true,
          validation: {
            required: true,
            min: 50, // cm
            max: 250, // cm
          },
          helpText: "We'll use this to calculate your BMI",
        },
        {
          id: "weight",
          type: QuestionType.NUMBER,
          label: "What is your current weight?",
          placeholder: "Enter weight",
          unitToggle: true,
          validation: {
            required: true,
            min: 20, // kg
            max: 300, // kg
          },
        },
        {
          id: "goal_weight",
          type: QuestionType.NUMBER,
          label: "What is your goal weight?",
          placeholder: "Enter goal weight",
          unitToggle: true,
          validation: {
            required: true,
            min: 20,
            max: 300,
            custom: (value: number) => {
              // This will be validated in real-time with current weight
              return null;
            },
          },
        },
      ],
    },
    {
      id: "activity-level",
      title: "Activity Level",
      questions: [
        {
          id: "activity_level",
          type: QuestionType.SELECT,
          label: "How would you describe your current activity level?",
          options: [
            { label: "Sedentary (little to no exercise)", value: "sedentary" },
            { label: "Lightly active (light exercise 1-3 days/week)", value: "light" },
            { label: "Moderately active (moderate exercise 3-5 days/week)", value: "moderate" },
            { label: "Very active (hard exercise 6-7 days/week)", value: "very_active" },
            { label: "Extremely active (physical job + exercise)", value: "extremely_active" },
          ],
          validation: {
            required: true,
          },
        },
        {
          id: "exercise_experience",
          type: QuestionType.RADIO,
          label: "What is your experience with fitness programs?",
          options: [
            { label: "Beginner (0-6 months)", value: "beginner" },
            { label: "Intermediate (6 months - 2 years)", value: "intermediate" },
            { label: "Advanced (2+ years)", value: "advanced" },
          ],
          validation: {
            required: true,
          },
        },
      ],
    },
    {
      id: "goals",
      title: "Your Goals",
      questions: [
        {
          id: "primary_goal",
          type: QuestionType.RADIO,
          label: "What is your primary fitness goal?",
          options: [
            { label: "Lose weight", value: "lose_weight" },
            { label: "Build muscle", value: "build_muscle" },
            { label: "Maintain current weight", value: "maintain" },
            { label: "Improve endurance", value: "endurance" },
            { label: "General health and wellness", value: "general_health" },
          ],
          validation: {
            required: true,
          },
        },
        {
          id: "has_previous_injury",
          type: QuestionType.RADIO,
          label: "Do you have any previous injuries or health conditions?",
          options: [
            { label: "Yes", value: "yes" },
            { label: "No", value: "no" },
            { label: "Prefer not to say", value: "prefer_not_to_say" },
          ],
          validation: {
            required: true,
          },
        },
        {
          id: "injury_details",
          type: QuestionType.TEXT,
          label: "Please describe your injury or health condition",
          placeholder: "Enter details",
          condition: {
            questionId: "has_previous_injury",
            operator: "equals",
            value: "yes",
          },
          validation: {
            required: false,
          },
        },
      ],
    },
    {
      id: "preferences",
      title: "Preferences",
      questions: [
        {
          id: "workout_duration",
          type: QuestionType.SELECT,
          label: "How much time can you dedicate to workouts per day?",
          options: [
            { label: "15-30 minutes", value: "15-30" },
            { label: "30-45 minutes", value: "30-45" },
            { label: "45-60 minutes", value: "45-60" },
            { label: "60+ minutes", value: "60+" },
          ],
          validation: {
            required: true,
          },
        },
        {
          id: "workout_frequency",
          type: QuestionType.SELECT,
          label: "How many days per week can you work out?",
          options: [
            { label: "2-3 days", value: "2-3" },
            { label: "4-5 days", value: "4-5" },
            { label: "6-7 days", value: "6-7" },
          ],
          validation: {
            required: true,
          },
        },
      ],
    },
  ],
};

