import { ButtonHTMLAttributes, ReactNode } from "react";
import { defaultTheme } from "@/config/themeConfig";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  children: ReactNode;
}

export function Button({ variant = "primary", children, className = "", ...props }: ButtonProps) {
  const baseStyles = "px-8 py-4 rounded-xl font-semibold text-base transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg";
  
  const getStyles = () => {
    switch (variant) {
      case "primary":
        return {
          background: `linear-gradient(135deg, ${defaultTheme.primaryColor} 0%, ${defaultTheme.secondaryColor} 100%)`,
          color: "white",
        };
      case "secondary":
        return {
          background: `linear-gradient(135deg, ${defaultTheme.secondaryColor} 0%, #dc2626 100%)`,
          color: "white",
        };
      case "outline":
        return {
          border: `2px solid ${defaultTheme.primaryColor}`,
          color: defaultTheme.primaryColor,
          backgroundColor: "transparent",
          boxShadow: "none",
        };
    }
  };

  return (
    <button
      className={`${baseStyles} ${variant === "primary" || variant === "secondary" ? "hover:shadow-xl hover:brightness-110" : "hover:bg-orange-50 dark:hover:bg-orange-900/20"} ${variant === "outline" ? "border-2 shadow-none" : ""} ${className}`}
      style={getStyles()}
      {...props}
    >
      {children}
    </button>
  );
}

