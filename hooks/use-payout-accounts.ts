"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";

export interface PayoutAccountItem {
  id: string;
  bankName: string;
  bankCode: string;
  accountName: string;
  accountNumber: string;
  status: string;
  isActive: boolean;
  organizationName?: string;
  organizationId?: string;
  dateCreated?: string;
  dateUpdated?: string;
}

export interface PayoutAccountsResponse {
  data: {
    data: PayoutAccountItem[];
    totalPages?: number;
    totalCount?: number;
    page?: number;
  };
}

export function usePayoutAccounts(params?: Record<string, any>) {
  const {
    data: payoutAccounts,
    isLoading,
    error,
    refetch,
  } = useQuery<PayoutAccountsResponse>({
    queryKey: ["payout-accounts", params],
    queryFn: () => apiClient.payoutAccounts.getAll(params),
    retry: false,
  });

  if (error) {
    toast.error("Failed to fetch payout accounts.");
  }

  return {
    payoutAccounts: payoutAccounts || null,
    isLoading,
    error,
    refetch,
  };
}

export interface PayoutAccountByIdResponse {
  data: PayoutAccountItem;
}

export function usePayoutAccountById(payoutAccountId?: string) {
  const {
    data: payoutAccount,
    isLoading,
    error,
    refetch,
  } = useQuery<PayoutAccountByIdResponse>({
    queryKey: ["payout-account", payoutAccountId],
    queryFn: () => apiClient.payoutAccounts.getById(payoutAccountId as string),
    enabled: !!payoutAccountId,
    retry: false,
  });

  if (error) {
    toast.error("Failed to fetch payout account details.");
  }

  return {
    payoutAccount: payoutAccount || null,
    isLoading,
    error,
    refetch,
  };
}

export const useUpdatePayoutAccountStatus = () => {
  const queryClient = useQueryClient();

  const {
    mutate: updatePayoutAccountStatus,
    isPending: isLoading,
    isSuccess,
    error,
  } = useMutation({
    mutationFn: ({
      id,
      status,
      rejectionReason,
    }: {
      id: string;
      status: string;
      rejectionReason?: string;
    }) =>
      apiClient.payoutAccounts.updateStatus(id, { status, rejectionReason }),
    onSuccess: () => {
      toast.success("Payout account status updated successfully!");
      // Invalidate relevant queries to refresh data
      queryClient.invalidateQueries({ queryKey: ["payout-accounts"] });
      queryClient.invalidateQueries({ queryKey: ["payout-account"] });
    },
    onError: (err: any) => {
      const message = err?.message || "Failed to update payout account status.";
      toast.error(message);
    },
  });

  return {
    updatePayoutAccountStatus,
    isLoading,
    isSuccess,
    error,
  };
};
