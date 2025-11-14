"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import { parseApiError } from "@/utils/helpers";

export function useCharges(params?: Record<string, any>) {
  // Filter out empty date parameters
  const filteredParams = { ...params };
  if (!filteredParams.StartDate || filteredParams.StartDate === "") {
    delete filteredParams.StartDate;
  }
  if (!filteredParams.EndDate || filteredParams.EndDate === "") {
    delete filteredParams.EndDate;
  }

  const {
    data: charges,
    isLoading: isLoadingCharges,
    error: chargesError,
    refetch: refetchCharges,
  } = useQuery({
    queryKey: ["charges", filteredParams],
    queryFn: () => apiClient.charges.getAll(filteredParams),
  });

  // Handle errors
  if (chargesError) {
    toast.error("Failed to fetch charges.");
  }

  return {
    charges: charges || [],
    isLoading: isLoadingCharges,
    error: chargesError,
    refetch: () => {
      refetchCharges();
    },
  };
}

export function useChargesType(params?: Record<string, any>) {
  const {
    data: chargesType,
    isLoading: isLoadingChargesType,
    error: chargesTypeError,
    refetch: refetchChargesType,
  } = useQuery({
    queryKey: ["chargesType", params],
    queryFn: () => apiClient.charges.getChargesType(params),
  });

  // Handle errors
  if (chargesTypeError) {
    toast.error("Failed to fetch charges type.");
  }

  return {
    chargesType: chargesType || [],
    isLoadingChargesType: isLoadingChargesType,
    chargesTypeError: chargesTypeError,
    refetch: () => {
      refetchChargesType();
    },
  };
}

export function useServiceNames(params?: Record<string, any>) {
  const {
    data: serviceNames,
    isLoading: isLoadingServiceNames,
    error: serviceNamesError,
    refetch: refetchServiceNames,
  } = useQuery({
    queryKey: ["serviceNames", params],
    queryFn: () => apiClient.charges.getServiceNames(params),
  });

  // Handle errors
  if (serviceNamesError) {
    toast.error("Failed to fetch service names.");
  }

  return {
    serviceNames: serviceNames || [],
    isLoadingServiceNames: isLoadingServiceNames,
    serviceNamesError: serviceNamesError,
    refetch: () => {
      refetchServiceNames();
    },
  };
}

export function useAddCharges() {
  const queryClient = useQueryClient();

  const {
    mutate: addCharges,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (data: Record<string, any>) =>
      apiClient.charges.addCharges(data),
    onSuccess: () => {
      toast.success("Charges added successfully.");
      queryClient.invalidateQueries({ queryKey: ["charges"] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  return {
    addCharges,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useEditCharges() {
  const queryClient = useQueryClient();

  const {
    mutate: editCharges,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: ({ data }: { data: Record<string, any> }) =>
      apiClient.charges.editCharges(data),
    onSuccess: () => {
      toast.success("Charges updated successfully.");
      queryClient.invalidateQueries({
        queryKey: ["charges", "organizationCharges"],
      });
    },
    onError: (error) => {
      // toast.error("Failed to add charges.");
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  return {
    editCharges,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useActivateCharges() {
  const queryClient = useQueryClient();

  const {
    mutate: activateCharges,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: ({
      organizationId,
      serviceName,
      isActive,
    }: {
      organizationId: string;
      serviceName: string;
      isActive: boolean;
    }) =>
      apiClient.charges.activateCharges(organizationId, serviceName, isActive),
    onSuccess: () => {
      toast.success("Charges status updated successfully.");
      queryClient.invalidateQueries({
        queryKey: ["charges", "organizationCharges"],
      });
    },
    onError: () => {
      toast.error("Failed to update charges status.");
    },
  });

  return {
    activateCharges,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useDeleteCharges() {
  const queryClient = useQueryClient();

  const {
    mutate: deleteCharges,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: ({
      organizationId,
      serviceName,
    }: {
      organizationId: string;
      serviceName: string;
    }) => apiClient.charges.deleteCharges(organizationId, serviceName),
    onSuccess: () => {
      toast.success("Charges deleted successfully.");
      queryClient.invalidateQueries({
        queryKey: ["charges", "organizationCharges"],
      });
    },
    onError: () => {
      toast.error("Failed to delete charges.");
    },
  });

  return {
    deleteCharges,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useOrganizationCharges({
  Page,
  PageSize,
  StartDate,
  EndDate,
  Search,
  status,
  organizationId,
}: any) {
  // Filter out empty date parameters
  const params: any = { Page, PageSize, Search, status };
  if (StartDate && StartDate !== "") {
    params.StartDate = StartDate;
  }
  if (EndDate && EndDate !== "") {
    params.EndDate = EndDate;
  }

  const {
    data: organizationCharges,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "organizationCharges",
      { Page, PageSize, StartDate, EndDate, Search, status, organizationId },
    ],
    queryFn: () =>
      apiClient.charges.getOrganizationCharges({
        organizationId,
        params,
      }),
    enabled: !!organizationId, // Only fetch when organizationId is available
  });

  if (error) {
    toast.error("Failed to fetch organization charges details.");
  }

  return {
    organizationCharges: organizationCharges || null,
    isLoading,
    error,
    refetch,
  };
}
