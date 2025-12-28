export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logo?: string;
  brandName: string;
  copy: {
    quizTitle: string;
    quizDescription: string;
    ctaText: string;
  };
}

export const defaultTheme: ThemeConfig = {
  primaryColor: "#f97316", // Energetic orange
  secondaryColor: "#ea580c", // Deep orange
  accentColor: "#22c55e", // Success green
  brandName: "Fitness Pro",
  copy: {
    quizTitle: "Find Your Perfect Fitness Plan",
    quizDescription: "Answer a few questions to get personalized recommendations",
    ctaText: "Get Started",
  },
};

