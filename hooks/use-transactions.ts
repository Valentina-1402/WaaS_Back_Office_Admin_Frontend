"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";

export function useTransactions(params?: Record<string, any>) {
  const {
    data: transactions,
    isLoading: isLoadingTransactions,
    error: transactionsError,
    refetch: refetchTransactions,
  } = useQuery({
    queryKey: ["transactions", params],
    queryFn: () => apiClient.transactions.getAll(params),
    retry: false,
  });

  // Handle errors
  if (transactionsError) {
    toast.error("Failed to fetch transaction.");
  }

  return {
    transactions: transactions || [],
    isLoading: isLoadingTransactions,
    error: transactionsError,
    refetch: () => {
      refetchTransactions();
    },
  };
}

export function useTransactionById(id: string | undefined) {
  const {
    data: transaction,
    isLoading: isLoadingTransaction,
    error: transactionError,
    refetch: refetchTransaction,
  } = useQuery({
    queryKey: ["transaction", id],
    queryFn: () => apiClient.transactions.getById(id),
  });

  // Handle errors
  if (transactionError) {
    toast.error("Failed to fetch transaction.");
  }

  return {
    transaction: transaction || [],
    isLoading: isLoadingTransaction,
    error: transactionError,
    refetch: () => {
      refetchTransaction();
    },
  };
}

export function useOrganizationTransactions({
  Page,
  PageSize,
  StartDate,
  EndDate,
  Search,
  status,
  IsInflow,
  organizationId,
}: any) {
  const {
    data: organizationTransactions,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "organizationTransactions",
      { Page, PageSize, StartDate, EndDate, Search, status, IsInflow },
    ],
    queryFn: () =>
      apiClient.transactions.getOrganizationTransactions({
        organizationId,
        params: {
          Page,
          PageSize,
          StartDate,
          EndDate,
          Search,
          IsInflow,
          status,
        },
      }),
    enabled: !!organizationId, // Only fetch when organizationId is available
  });

  if (error) {
    toast.error("Failed to fetch organization transactions details.");
  }

  return {
    organizationTransactions: organizationTransactions || null,
    isLoading,
    error,
    refetch,
  };
}

export function useWalletTransactions({
  Page,
  PageSize,
  StartDate,
  EndDate,
  Search,
  status,
  walletId,
  IsInflow,
}: any) {
  const {
    data: walletTransactions,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "walletTransactions",
      {
        Page,
        PageSize,
        StartDate,
        EndDate,
        Search,
        status,
        IsInflow,
        walletId,
      },
    ],
    queryFn: () =>
      apiClient.transactions.getWalletTransactions({
        walletId,
        params: {
          Page,
          PageSize,
          StartDate,
          EndDate,
          Search,
          status,
          IsInflow,
        },
      }),
    enabled: !!walletId, // Only fetch when organizationId is available
  });

  if (error) {
    toast.error("Failed to fetch wallet transactions details.");
  }

  return {
    walletTransactions: walletTransactions || null,
    isLoading,
    error,
    refetch,
  };
}

export function useCustomerTransactions({
  Page,
  PageSize,
  StartDate,
  EndDate,
  Search,
  status,
  customerId,
  IsInflow,
}: any) {
  const {
    data: customerTransactions,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "customerTransactions",
      { Page, PageSize, StartDate, EndDate, Search, status, IsInflow },
    ],
    queryFn: () =>
      apiClient.transactions.getCustomerTransactions({
        customerId,
        params: {
          Page,
          PageSize,
          StartDate,
          EndDate,
          status,
          Search,
          IsInflow,
        },
      }),
    enabled: !!customerId, // Only fetch when customerId is available
  });

  if (error) {
    toast.error("Failed to fetch customer transactions details.");
  }

  return {
    customerTransactions: customerTransactions || null,
    isLoading,
    error,
    refetch,
  };
}
