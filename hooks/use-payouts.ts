"use client";

import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";
import { mockPayoutsAPI } from "@/lib/mock-data/payouts";

export function usePayouts(params?: Record<string, any>) {
  const {
    data: payouts,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["payouts", params],
    // For now, use mock API to decouple backend
    queryFn: () => mockPayoutsAPI.getPayouts(params),
    retry: false,
  });

  if (error) {
    toast.error("Failed to fetch payouts.");
  }

  return {
    payouts: payouts || null,
    isLoading,
    error,
    refetch,
  };
}
