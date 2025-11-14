import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";

export interface TopPerformingWallet {
  position: number;
  indexCount: number;
  organizationName: string;
  customerFullName: string | null;
  walletAccountNumber: string;
  availableBalance: number;
  ledgerBalance: number;
  walletClassType: string;
  dateJoined: string;
  walletId: string;
  walletOwnerType: string;
}

export interface TopOrganization {
  position: number;
  indexCount: number;
  organizationName: string;
  customerWalletCount: number;
  customerBalanceForOrganization: number;
  organizationId: string;
  organizationDateCreated: string;
  organizationWalletType: string;
}

export interface WalletBalanceOverview {
  totalOrganizationWalletBalance: number;
  totalCustomerWalletBalance: number;
  combinedTotalBalance: number;
  organizationWalletPercentage: number;
  customerWalletPercentage: number;
  lastCalculated: string;
}

interface UseTopPerformingWalletsProps {
  ownerType?: "organizationWallet" | "customerWallet" | "all";
  count?: number;
  sortBy?: "volume" | "value" | undefined;
  walletType?: "all" | "open" | "closed";
  startDate?: string;
  endDate?: string;
}

export const useTopPerformingWallets = ({
  ownerType = "all",
  count = 10,
  sortBy,
  walletType,
  startDate,
  endDate,
}: UseTopPerformingWalletsProps = {}) => {
  return useQuery({
    queryKey: [
      "top-performing-wallets",
      ownerType,
      count,
      sortBy,
      walletType,
      startDate,
      endDate,
    ],
    queryFn: async () => {
      const params: any = {
        ownerType,
        count,
        walletType,
        startDate,
        endDate,
      };

      // Only add sortBy if it's provided (for volume/value metrics)
      if (sortBy) {
        params.sortBy = sortBy;
      }

      const response = await apiClient.dashboard.getTopPerformingWallets(
        params
      );
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useTopOrganizations = ({
  organizationsMetric,
  count = 10,
}: {
  organizationsMetric?: string;
  count?: number;
}) => {
  return useQuery({
    queryKey: ["top-organizations", organizationsMetric, count],
    queryFn: async () => {
      const response = await apiClient.dashboard.getTopOrganizations({
        metric: organizationsMetric, // Map to the correct API parameter name
        count,
      });
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useWalletBalanceOverview = () => {
  return useQuery({
    queryKey: ["wallet-balance-overview"],
    queryFn: async () => {
      const response = await apiClient.dashboard.getWalletBalanceOverview();
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useDashboardOverview = ({
  startDate,
  endDate,
}: {
  startDate: string | null;
  endDate: string | null;
}) => {
  return useQuery({
    queryKey: ["dashboard-overview", startDate, endDate],
    queryFn: async () => {
      const response = await apiClient.dashboard.getDashboardOverview({
        startDate,
        endDate,
      });
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useGetOrganizationStats = ({
  startDate,
  endDate,
}: {
  startDate: string | null;
  endDate: string | null;
}) => {
  return useQuery({
    queryKey: ["dashboard-organization-stats", startDate, endDate],
    queryFn: async () => {
      const response = await apiClient.dashboard.getOrganizationStats({
        startDate,
        endDate,
      });
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useDashboardAnalytics = () => {
  return useQuery({
    queryKey: ["dashboard-analytics"],
    queryFn: async () => {
      const response = await apiClient.dashboard.getDashboardAnalytics();
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useGetOrganizationMetrics = ({
  startDate,
  endDate,
}: {
  startDate: string | null;
  endDate: string | null;
}) => {
  return useQuery({
    queryKey: ["get-organization-metrics", startDate, endDate],
    queryFn: async () => {
      const response = await apiClient.dashboard.getOrganizationMetrics({
        startDate,
        endDate,
      });
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useGetTransactionMetrics = ({
  startDate,
  endDate,
}: {
  startDate: string | null;
  endDate: string | null;
}) => {
  return useQuery({
    queryKey: ["get-transaction-metrics", startDate, endDate],
    queryFn: async () => {
      const response = await apiClient.dashboard.getTransactionMetrics({
        startDate,
        endDate,
      });
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useGetOverviewMetrics = ({
  startDate,
  endDate,
}: {
  startDate: string | null;
  endDate: string | null;
}) => {
  return useQuery({
    queryKey: ["get-overview-metrics", startDate, endDate],
    queryFn: async () => {
      const response = await apiClient.dashboard.getOverviewMetrics({
        startDate,
        endDate,
      });
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

// NEW: Weekly wallet count for a single organization
export const useWeekWeekWalletCount = (organizationId: string) => {
  return useQuery({
    queryKey: ["week-week-wallet-count", organizationId],
    queryFn: async () => {
      const response = await apiClient.organizationAnalysis.getWeekWeekWalletCount(
        organizationId
      );
      return response;
    },
    enabled: !!organizationId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};
