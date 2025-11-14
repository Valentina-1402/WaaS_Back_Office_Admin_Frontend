"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import { POSDevice, POSDeviceTransaction } from "@/types";

export interface DeviceOverview {
  totalDevices: number;
  assignedDevices: number;
  unassignedDevices: number;
  pendingRequests: number;
}

export function usePOSDevices(params?: Record<string, any>) {
  // Filter out empty date parameters
  const filteredParams = { ...params };
  if (!filteredParams.StartDate || filteredParams.StartDate === "") {
    delete filteredParams.StartDate;
  }
  if (!filteredParams.EndDate || filteredParams.EndDate === "") {
    delete filteredParams.EndDate;
  }

  const {
    data: devices,
    isLoading: isLoadingDevices,
    error: devicesError,
    refetch: refetchDevices,
  } = useQuery({
    queryKey: ["pos-devices", filteredParams],
    queryFn: () => apiClient.pos.getAllDevices(filteredParams),
  });

  // Handle errors
  if (devicesError) {
    toast.error("Failed to fetch POS devices.");
  }

  return {
    devices: devices?.data?.data || devices?.data || devices || [],
    isLoading: isLoadingDevices,
    error: devicesError,
    refetch: () => {
      refetchDevices();
    },
  };
}

export function useUnassignedPOSDevices(
  params?: Record<string, any>,
  options?: { enabled?: boolean }
) {
  // Filter out empty date parameters
  const filteredParams = { ...params };
  if (!filteredParams.StartDate || filteredParams.StartDate === "") {
    delete filteredParams.StartDate;
  }
  if (!filteredParams.EndDate || filteredParams.EndDate === "") {
    delete filteredParams.EndDate;
  }

  const {
    data: devices,
    isLoading: isLoadingDevices,
    error: devicesError,
    refetch: refetchDevices,
  } = useQuery({
    queryKey: ["unassigned-pos-devices", filteredParams],
    queryFn: () => apiClient.pos.getUnassignedDevices(filteredParams),
    enabled: options?.enabled !== false,
  });

  // Handle errors
  if (devicesError) {
    toast.error("Failed to fetch unassigned POS devices.");
  }

  return {
    devices: devices?.data?.data || devices?.data || devices || [],
    isLoading: isLoadingDevices,
    pageCount: devices?.data?.totalPages || 0,
    itemsCount: devices?.data?.totalCount || 0,
    currentPage: devices?.data?.page || 1,
    error: devicesError,
    refetch: () => {
      refetchDevices();
    },
  };
}

export function useAssignedPOSDevices(
  params?: Record<string, any>,
  options?: { enabled?: boolean }
) {
  // Filter out empty date parameters
  const filteredParams = { ...params };
  if (!filteredParams.StartDate || filteredParams.StartDate === "") {
    delete filteredParams.StartDate;
  }
  if (!filteredParams.EndDate || filteredParams.EndDate === "") {
    delete filteredParams.EndDate;
  }

  const {
    data: devices,
    isLoading: isLoadingDevices,
    error: devicesError,
    refetch: refetchDevices,
  } = useQuery({
    queryKey: ["assigned-pos-devices", filteredParams],
    queryFn: () => apiClient.pos.getAssignedDevices(filteredParams),
    enabled: options?.enabled !== false,
  });

  // Handle errors
  if (devicesError) {
    toast.error("Failed to fetch assigned POS devices.");
  }

  return {
    devices: devices?.data?.data || devices?.data || devices || [],
    isLoading: isLoadingDevices,
    error: devicesError,
    pageCount: devices?.data?.totalPages || 0,
    itemsCount: devices?.data?.totalCount || 0,
    currentPage: devices?.data?.page || 1,
    refetch: () => {
      refetchDevices();
    },
  };
}

export function usePOSRequests(
  params?: Record<string, any>,
  options?: { enabled?: boolean }
) {
  // Filter out empty date parameters
  const filteredParams = { ...params };
  if (!filteredParams.StartDate || filteredParams.StartDate === "") {
    delete filteredParams.StartDate;
  }
  if (!filteredParams.EndDate || filteredParams.EndDate === "") {
    delete filteredParams.EndDate;
  }

  const {
    data: requests,
    isLoading: isLoadingRequests,
    error: requestsError,
    refetch: refetchRequests,
  } = useQuery({
    queryKey: ["pos-requests", filteredParams],
    queryFn: () => apiClient.pos.getPOSRequests(filteredParams),
    enabled: options?.enabled !== false,
  });

  // Handle errors
  if (requestsError) {
    toast.error("Failed to fetch POS requests.");
  }

  return {
    requests: requests?.data?.data || requests?.data || requests || [],
    isLoading: isLoadingRequests,
    error: requestsError,
    refetch: () => {
      refetchRequests();
    },
  };
}

export function usePOSDeviceById(deviceId: string) {
  const {
    data: device,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["pos-device", deviceId],
    queryFn: () => apiClient.pos.getDeviceById(deviceId),
    enabled: !!deviceId,
  });

  if (error) {
    toast.error("Failed to fetch device details.");
  }

  return {
    device: device?.data || device || null,
    isLoading,
    error,
    refetch,
  };
}

export function usePOSDeviceTransactions(
  deviceId: string,
  params?: Record<string, any>
) {
  const {
    data: transactions,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["pos-device-transactions", deviceId, params],
    queryFn: () => apiClient.pos.getDeviceTransactions(deviceId, params),
    enabled: !!deviceId,
  });

  if (error) {
    toast.error("Failed to fetch device transactions.");
  }

  return {
    transactions: transactions?.data || transactions || [],
    isLoading,
    error,
    refetch,
  };
}

export function useAssignedPOSDetails(accountNumber: string) {
  const {
    data: assignedDetails,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["assigned-pos-details", accountNumber],
    queryFn: () => apiClient.pos.getAssignedPOSDetails(accountNumber),
    enabled: !!accountNumber,
  });

  if (error) {
    toast.error("Failed to fetch assigned POS details.");
  }

  return {
    assignedDetails: assignedDetails?.data || assignedDetails || null,
    isLoading,
    error,
    refetch,
  };
}

export function useRegisterPOSDevice() {
  const queryClient = useQueryClient();

  const {
    mutate: registerDevice,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (data: Record<string, any>) =>
      apiClient.pos.registerDevice(data),
    onSuccess: () => {
      toast.success("POS device registered successfully.");
      queryClient.invalidateQueries({ queryKey: ["pos-devices"] });
    },
    onError: () => {
      toast.error("Failed to register POS device.");
    },
  });

  return {
    registerDevice,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useBatchRegisterPOSDevices() {
  const queryClient = useQueryClient();

  const {
    mutate: batchRegisterDevices,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (data: FormData) => apiClient.pos.batchRegisterDevices(data),
    onSuccess: () => {
      toast.success("POS devices batch registered successfully.");
      queryClient.invalidateQueries({ queryKey: ["pos-devices"] });
    },
    onError: () => {
      toast.error("Failed to batch register POS devices.");
    },
  });

  return {
    batchRegisterDevices,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useAssignPOSDevice() {
  const queryClient = useQueryClient();

  const {
    mutate: assignDevice,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: ({
      deviceId,
      data,
    }: {
      deviceId: string;
      data: Record<string, any>;
    }) => apiClient.pos.assignDevice(deviceId, data),
    onSuccess: () => {
      toast.success("POS device assigned successfully.");
      queryClient.invalidateQueries({ queryKey: ["pos-devices"] });
    },
    onError: () => {
      toast.error("Failed to assign POS device.");
    },
  });

  return {
    assignDevice,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useUnassignPOSDevice() {
  const queryClient = useQueryClient();

  const {
    mutate: unassignDevice,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (deviceId: string) => apiClient.pos.unassignDevice(deviceId),
    onSuccess: () => {
      toast.success("POS device unassigned successfully.");
      queryClient.invalidateQueries({ queryKey: ["pos-devices"] });
    },
    onError: () => {
      toast.error("Failed to unassign POS device.");
    },
  });

  return {
    unassignDevice,
    isLoading,
    isError,
    isSuccess,
  };
}

export function usePOSDeviceOverview() {
  const {
    data: deviceOverview,
    isLoading: isLoadingDeviceOverview,
    error: deviceOverviewError,
    refetch: refetchDeviceOverview,
  } = useQuery({
    queryKey: ["pos-device-overview"],
    queryFn: async () => {
      const response = await apiClient.pos.getDeviceOverview();
      return response.data as DeviceOverview;
    },
    retry: false,
  });

  // Handle errors
  if (deviceOverviewError) {
    toast.error("Failed to fetch POS device overview.");
  }

  return {
    deviceOverview: deviceOverview || {
      totalDevices: 0,
      assignedDevices: 0,
      unassignedDevices: 0,
      pendingRequests: 0,
    },
    isLoading: isLoadingDeviceOverview,
    error: deviceOverviewError,
    refetch: () => {
      refetchDeviceOverview();
    },
  };
}

export function useUpdatePOSRequestStatus() {
  const queryClient = useQueryClient();

  const {
    mutate: updateStatus,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (data: {
      organizationId: string;
      status: number;
      accountNumber: string;
    }) => apiClient.pos.updatePOSRequestStatus(data),
    onSuccess: () => {
      toast.success("POS request status updated successfully.");
      queryClient.invalidateQueries({ queryKey: ["pos-requests"] });
      queryClient.invalidateQueries({ queryKey: ["pos-device-overview"] });
    },
    onError: () => {
      toast.error("Failed to update POS request status.");
    },
  });

  return {
    updateStatus,
    isLoading,
    isError,
    isSuccess,
  };
}
