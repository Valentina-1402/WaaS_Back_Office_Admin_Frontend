"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";

export function useOrganizations(
  params?: Record<string, any> & { listType?: "all" | "active" | "inactive" }
) {
  const {
    data: organizations,
    isLoading: isLoadingOrganizations,
    error: organizationsError,
    refetch: refetchOrganizations,
  } = useQuery({
    queryKey: ["organizations", params],
    queryFn: () => {
      const listType = params?.listType || "all";
      if (listType === "active") {
        return apiClient.organizations.getActive(params);
      }
      if (listType === "inactive") {
        return apiClient.organizations.getInactive(params);
      }
      return apiClient.organizations.getAll(params);
    },
    enabled: !!params, // Only run query if params are provided
  });

  const {
    data: summary,
    isLoading: isLoadingSummary,
    error: summaryError,
    refetch: refetchSummary,
  } = useQuery({
    queryKey: ["organizationSummary"],
    queryFn: apiClient.organizations.getSummary,
  });

  // Handle errors
  if (organizationsError) {
    toast.error("Failed to fetch organizations.");
  }

  if (summaryError) {
    toast.error("Failed to fetch organization summary.");
  }

  return {
    organizations: organizations || [],
    summary: summary || {},
    isLoading: isLoadingOrganizations || isLoadingSummary,
    error: organizationsError || summaryError,
    refetch: () => {
      refetchOrganizations();
      refetchSummary();
    },
  };
}

export function useExportOrganizations() {
  const exportOrganizations = async (
    params: Record<string, any> & { fileType: "csv" | "xlsx" }
  ) => {
    try {
      await apiClient.organizations.exportFile(params); // exportFile handles file download
      toast.success("Export started!");
    } catch (error) {
      toast.error("Failed to export organizations.");
    }
  };

  return { exportOrganizations };
}

export function useOrganizationById(organizationId: any) {
  const {
    data: organization,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["organization", organizationId],
    queryFn: () => apiClient.organizations.getById(organizationId),
    enabled: !!organizationId, // Only fetch when organizationId is available
  });

  if (error) {
    toast.error("Failed to fetch organization details.");
  }

  return {
    organization: organization || null,
    isLoading,
    error,
    refetch,
  };
}

export function useToggleOrganizationStatus(
  organizationId: string,
  params?: Record<string, any>
) {
  const queryClient = useQueryClient();

  const {
    mutate: toggleStatus,
    isPending: isToggling,
    error: toggleError,
    isSuccess,
  } = useMutation({
    mutationFn: () =>
      apiClient.organizations.toggleStatus(organizationId, params),
    onSuccess: () => {
      toast.success("Organization status updated.");
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      queryClient.invalidateQueries({ queryKey: ["organizationSummary"] });
    },
    onError: () => {
      toast.error("Failed to update organization status.");
    },
  });

  return {
    toggleStatus,
    isToggling,
    toggleError,
    isSuccess,
  };
}

export function useOrganizationBalances(organizationId: any) {
  const {
    data: organizationBalances,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["organizationBalances", organizationId],
    queryFn: () =>
      apiClient.organizations.getOrganizationBalances(organizationId),
    enabled: !!organizationId, // Only fetch when organizationId is available
  });

  if (error) {
    toast.error("Failed to fetch organization balances.");
  }

  return {
    organizationBalances: organizationBalances || null,
    isLoading,
    error,
    refetch,
  };
}
