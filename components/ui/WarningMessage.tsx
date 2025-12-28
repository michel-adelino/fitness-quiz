interface WarningMessageProps {
  type?: "error" | "warning" | "info" | "success";
  message: string;
  suggestion?: number;
  onApplySuggestion?: () => void;
}

export function WarningMessage({ type = "warning", message, suggestion, onApplySuggestion }: WarningMessageProps) {
  const styles = {
    error: "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-200",
    warning: "bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-200",
    info: "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-200",
    success: "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-200",
  };

  const icons = {
    error: "⚠️",
    warning: "⚠️",
    info: "ℹ️",
    success: "✓",
  };

  return (
    <div className={`mt-3 p-4 rounded-xl border-2 ${styles[type]} shadow-sm`}>
      <div className="flex items-start gap-3">
        <span className="text-xl flex-shrink-0">{icons[type]}</span>
        <div className="flex-1">
          <p className="text-sm font-medium leading-relaxed">{message}</p>
          {suggestion !== undefined && onApplySuggestion && (
            <button
              onClick={onApplySuggestion}
              className="mt-3 px-4 py-2 text-sm font-semibold bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              Adjust to {Math.round(suggestion)}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

