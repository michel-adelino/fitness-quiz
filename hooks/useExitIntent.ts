"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useQuiz } from "./useQuiz";

const EXIT_INTENT_THROTTLE_KEY = "exit-intent-shown";

export function useExitIntent() {
  const [showModal, setShowModal] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { state } = useQuiz();

  const hasAnswers = Object.keys(state.answers).length > 0;

  const checkThrottle = useCallback((): boolean => {
    if (typeof window === "undefined") return false;
    
    const shown = sessionStorage.getItem(EXIT_INTENT_THROTTLE_KEY);
    if (shown === "true") {
      return false; // Already shown in this session
    }
    return true;
  }, []);

  const setThrottle = useCallback(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(EXIT_INTENT_THROTTLE_KEY, "true");
    }
  }, []);

  const handleBeforeUnload = useCallback(
    (e: BeforeUnloadEvent) => {
      if (!hasAnswers || !checkThrottle()) return;

      e.preventDefault();
      e.returnValue = "";
      setShowModal(true);
      setThrottle();
    },
    [hasAnswers, checkThrottle, setThrottle]
  );

  const handleContinue = useCallback(() => {
    setShowModal(false);
    setPendingNavigation(null);
  }, []);

  const handleSaveAndExit = useCallback(() => {
    // State is already saved to localStorage via useQuiz hook
    setShowModal(false);
    if (pendingNavigation) {
      router.push(pendingNavigation);
    } else {
      router.push("/");
    }
  }, [pendingNavigation, router]);

  useEffect(() => {
    if (!hasAnswers || pathname !== "/") return;

    // Handle browser back/forward
    const handlePopState = () => {
      if (checkThrottle()) {
        setShowModal(true);
        setThrottle();
        window.history.pushState(null, "", window.location.href);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("popstate", handlePopState);
    window.history.pushState(null, "", window.location.href);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [hasAnswers, pathname, handleBeforeUnload, checkThrottle, setThrottle]);

  // Intercept Next.js router navigation
  useEffect(() => {
    if (!hasAnswers || pathname !== "/") return;

    const handleRouteChange = (url: string) => {
      if (url !== "/" && checkThrottle()) {
        setPendingNavigation(url);
        setShowModal(true);
        setThrottle();
        return false; // Prevent navigation
      }
    };

    // Note: Next.js App Router doesn't have router events like Pages Router
    // We'll handle this differently - by checking in components
  }, [hasAnswers, pathname, checkThrottle, setThrottle]);

  return {
    showModal,
    handleContinue,
    handleSaveAndExit,
    pendingNavigation,
  };
}

