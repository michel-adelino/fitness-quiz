import { QuizContainer } from "@/components/quiz/QuizContainer";
import { defaultTheme } from "@/config/themeConfig";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-8 md:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-block mb-4">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-2xl gradient-fitness flex items-center justify-center shadow-lg">
              <span className="text-3xl md:text-4xl">💪</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            {defaultTheme.copy.quizTitle}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {defaultTheme.copy.quizDescription}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-6 md:p-8 lg:p-10">
          <QuizContainer />
        </div>
      </div>
    </div>
  );
}
