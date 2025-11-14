"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";

export function useWallets(params?: Record<string, any>) {
  const {
    data: wallets,
    isLoading: isLoadingWallets,
    error: walletsError,
    refetch: refetchWallets,
  } = useQuery({
    queryKey: ["wallets", params],
    queryFn: () => apiClient.wallets.getAll(params),
  });

  // Handle errors
  if (walletsError) {
    toast.error("Failed to fetch wallets.");
  }

  return {
    wallets: wallets || [],
    isLoading: isLoadingWallets,
    error: walletsError,
    refetch: () => {
      refetchWallets();
    },
  };
}

export function useWalletById(id: any) {
  const {
    data: wallet,
    isLoading: isLoadingWallet,
    error: walletError,
    refetch: refetchWallet,
  } = useQuery({
    queryKey: ["wallet", id],
    queryFn: () => apiClient.wallets.getById(id),
  });

  // Handle errors
  if (walletError) {
    toast.error("Failed to fetch wallet.");
  }

  return {
    wallet: wallet || [],
    isLoading: isLoadingWallet,
    error: walletError,
    refetch: () => {
      refetchWallet();
    },
  };
}

export function useRestrictionTypes() {
  const {
    data: restrictionTypes,
    isLoading: isLoadingRestrictionTypes,
    error: restrictionTypesError,
  } = useQuery({
    queryKey: ["restrictionTypes"],
    queryFn: () => apiClient.wallets.getRestrictionTypes(),
  });

  // Handle errors
  if (restrictionTypesError) {
    toast.error("Failed to fetch restriction types.");
  }

  return {
    restrictionTypes: restrictionTypes || [],
    isLoading: isLoadingRestrictionTypes,
    error: restrictionTypesError,
  };
}

export function useOrganizationWallets({
  pageNumber = 1,
  PageSize = 25,
  StartDate = "",
  EndDate = "",
  status = "",
  Search = "",
  organizationId = "",
}: any) {
  const {
    data: organizationWallets,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "organizationWallets",
      {
        pageNumber,
        PageSize,
        StartDate,
        EndDate,
        status,
        Search,
        organizationId,
      },
    ],
    queryFn: () =>
      apiClient.wallets.getOrganizationWallets({
        organizationId,
        params: { pageNumber, PageSize, StartDate, EndDate, status, Search },
      }),
    enabled: !!organizationId, // Only fetch when organizationId is available
  });

  if (error) {
    toast.error("Failed to fetch organization wallets.");
  }

  return {
    organizationWallets: organizationWallets || null,
    isLoading,
    error,
    refetch,
  };
}

export function useOrganizationCustomerWallets({
  Page = 1,
  PageSize = 25,
  StartDate = "",
  EndDate = "",
  status = "",
  Search = "",
  organizationId = "",
}: any) {
  const {
    data: organizationCustomerWallets,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "organizationCustomerWallets",
      { Page, PageSize, StartDate, EndDate, status, Search, organizationId },
    ],
    queryFn: () =>
      apiClient.wallets.getOrganizationCustomerWallets({
        organizationId,
        params: { Page, PageSize, StartDate, EndDate, status, Search },
      }),
    enabled: !!organizationId, // Only fetch when organizationId is available
  });

  if (error) {
    toast.error("Failed to fetch organization customer wallets.");
  }

  return {
    organizationCustomerWallets: organizationCustomerWallets || null,
    isLoading,
    error,
    refetch,
  };
}

export function useCustomerWallets({
  Page,
  PageSize,
  StartDate,
  EndDate,
  Search,
  customerId,
}: any) {
  const {
    data: customerWallets,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "customerWallets",
      { Page, PageSize, StartDate, EndDate, Search, customerId },
    ],
    queryFn: () =>
      apiClient.wallets.getCustomerWallets({
        customerId,
        // params: { Page, PageSize, StartDate, EndDate, Search },
      }),
    enabled: !!customerId, // Only fetch when customerId is available
  });

  if (error) {
    toast.error("Failed to fetch customer wallets.");
  }

  return {
    customerWallets: customerWallets || null,
    isLoading,
    error,
    refetch,
  };
}

export function useCloseWallet() {
  const queryClient = useQueryClient();

  const {
    mutate: closeWallet,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (walletId: string) => apiClient.wallets.closeWallet(walletId),
    onSuccess: () => {
      toast.success("Wallet closed successfully.");
      queryClient.invalidateQueries({
        queryKey: ["wallets"],
      });
    },
    onError: () => {
      toast.error("Failed to close wallet.");
    },
  });

  return {
    closeWallet,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useUnrestrictWallet() {
  const queryClient = useQueryClient();

  const {
    mutate: unrestrictWallet,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (walletId: string) =>
      apiClient.wallets.unrestrictWallet(walletId),
    onSuccess: () => {
      toast.success("Wallet unrestricted successfully.");
      queryClient.invalidateQueries({
        queryKey: ["wallets"],
      });
    },
    onError: () => {
      toast.error("Failed to unrestrict wallet.");
    },
  });

  return {
    unrestrictWallet,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useRestrictWallet(
  walletId: string,
  params?: Record<string, any>
) {
  const queryClient = useQueryClient();

  const {
    mutate: restrictWallet,
    isPending: isRestrictIngWallet,
    error: restrictError,
    isSuccess: isRestrictSuccess,
  } = useMutation({
    mutationFn: () => apiClient.wallets.restrictWallet(walletId, params),
    onSuccess: () => {
      toast.success("Wallet restricted successfully.");
      queryClient.invalidateQueries({ queryKey: ["wallets"] });
    },
    onError: () => {
      toast.error("Failed to restrict wallet.");
    },
  });

  return {
    restrictWallet,
    isRestrictIngWallet,
    restrictError,
    isRestrictSuccess,
  };
}

export function useOpenWallet() {
  const queryClient = useQueryClient();

  const {
    mutate: openWallet,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (walletId: string) => apiClient.wallets.openWallet(walletId),
    onSuccess: () => {
      toast.success("Wallet reopened successfully.");
      queryClient.invalidateQueries({
        queryKey: ["wallets"],
      });
    },
    onError: () => {
      toast.error("Failed to reopen wallet.");
    },
  });

  return {
    openWallet,
    isLoading,
    isError,
    isSuccess,
  };
}
