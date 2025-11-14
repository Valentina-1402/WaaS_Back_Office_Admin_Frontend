import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";

export function useCashbackConfigs({
  Page,
  PageSize,
  StartDate,
  EndDate,
  Search,
  isActive,
}: any) {
  const {
    data: cashbackConfigs,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "cashbackConfigs",
      { Page, PageSize, StartDate, EndDate, Search, isActive },
    ],
    queryFn: () =>
      apiClient.cashback.getConfigs({
        Page,
        PageSize,
        StartDate,
        EndDate,
        Search,
        isActive,
      }),
  });

  if (error) {
    toast.error("Failed to fetch cashback configurations.");
  }

  return {
    cashbackConfigs: cashbackConfigs || null,
    isLoading,
    error,
    refetch,
  };
}

export function useCashbackTransactions({
  Page,
  PageSize,
  StartDate,
  EndDate,
  Search,
  Status,
  enabled = true,
}: any) {
  const {
    data: cashbackTransactions,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "cashbackTransactions",
      {
        Page,
        PageSize,
        StartDate,
        EndDate,
        Search,
        Status,
      },
    ],
    queryFn: () =>
      apiClient.cashback.getTransactions({
        Page,
        PageSize,
        StartDate,
        EndDate,
        Search,
        Status,
      }),
    enabled,
  });

  if (error) {
    toast.error("Failed to fetch cashback transactions.");
  }

  return {
    cashbackTransactions: cashbackTransactions || null,
    isLoading,
    error,
    refetch,
  };
}

export function useCashbackConfigById({ id, params, enabled = true }: any) {
  const {
    data: cashbackConfig,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["cashbackConfig", id, params],
    queryFn: () => apiClient.cashback.getConfigById(id, params),
    enabled: enabled && !!id,
  });

  if (error) {
    toast.error("Failed to fetch cashback configuration details.");
  }

  return {
    cashbackConfig: cashbackConfig || null,
    isLoading,
    error,
    refetch,
  };
}
