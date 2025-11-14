"use client";
import { useAuthStore } from "@/lib/auth";
import { useEffect, useRef } from "react";

const INACTIVITY_LIMIT = 15 * 60 * 1000; // 15 minutes

export default function InactivityHandler() {
  const timer = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    if (timer.current) clearTimeout(timer.current);

    timer.current = setTimeout(() => {
      // Trigger logout
      useAuthStore.getState().logout?.();
      // Or redirect to logout route
      // window.location.href = '/logout';
    }, INACTIVITY_LIMIT);
  };

  useEffect(() => {
    // Events to detect user activity
    const events = ["mousemove", "keydown", "mousedown", "touchstart"];

    events.forEach((event) => window.addEventListener(event, resetTimer));

    resetTimer(); // Start the timer initially

    return () => {
      events.forEach((event) => window.removeEventListener(event, resetTimer));
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return null; // This component doesn't render anything
}
