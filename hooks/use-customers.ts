"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import { parseApiError } from "@/utils/helpers";

export function useCustomers(params?: Record<string, any>) {
  const {
    data: customers,
    isLoading: isLoadingCustomers,
    error: customersError,
    refetch: refetchCustomers,
  } = useQuery({
    queryKey: ["customers", params],
    queryFn: () => apiClient.customers.getAll(params),
    enabled: !!params, // Only run query if params are provided
  });

  const {
    data: summary,
    isLoading: isLoadingSummary,
    error: summaryError,
    refetch: refetchSummary,
  } = useQuery({
    queryKey: ["customersSummary", params?.CustomerType],
    queryFn: () => apiClient.customers.getSummary(),
  });

  // Handle errors
  if (customersError) {
    toast.error("Failed to fetch customers.");
  }

  if (summaryError) {
    toast.error("Failed to fetch customers summary.");
  }

  return {
    customers: customers || [],
    summary: summary || {},
    isLoading: isLoadingCustomers || isLoadingSummary,
    error: customersError || summaryError,
    refetch: () => {
      refetchCustomers();
      refetchSummary();
    },
  };
}

export function useCorporateCustomers(params?: Record<string, any>) {
  const {
    data: corporateCustomers,
    isLoading: isLoadingCorporateCustomers,
    error: corporateCustomersError,
    refetch: refetchCorporateCustomers,
  } = useQuery({
    queryKey: ["corporateCustomers", params],
    queryFn: () => apiClient.customers.getCorporateCustomers(params),
    enabled: !!params, // Only run query if params are provided
  });

  // Handle errors
  if (corporateCustomersError) {
    toast.error("Failed to fetch corporate customers.");
  }

  return {
    corporateCustomers: corporateCustomers || [],
    isLoading: isLoadingCorporateCustomers,
    error: corporateCustomersError,
    refetch: refetchCorporateCustomers,
  };
}

export function useCorporateCustomerById(customerId: any) {
  const {
    data: corporateCustomer,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["corporateCustomer", customerId],
    queryFn: () => apiClient.customers.getCorporateCustomerById(customerId),
    enabled: !!customerId, // Only fetch when customerId is available
  });

  if (error) {
    toast.error("Failed to fetch corporate customer details.");
  }

  return {
    corporateCustomer: corporateCustomer || null,
    isLoading,
    error,
    refetch,
  };
}

export function useCustomersById(customerId: any) {
  const {
    data: customer,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["customer", customerId],
    queryFn: () => apiClient.customers.getById(customerId),
    enabled: !!customerId, // Only fetch when organizationId is available
  });

  if (error) {
    toast.error("Failed to fetch organization details.");
  }

  return {
    customer: customer || null,
    isLoading,
    error,
    refetch,
  };
}

// export function useOrganizationCustomers(organizationId: any) {
//   const {
//     data: organizationCustomers,
//     isLoading,
//     error,
//     refetch,
//   } = useQuery({
//     queryKey: ["customer", organizationId],
//     queryFn: () => apiClient.customers.getOrganizationCustomers(organizationId),
//     enabled: !!organizationId, // Only fetch when organizationId is available
//   });

//   if (error) {
//     toast.error("Failed to fetch customers.");
//   }

//   return {
//     organizationCustomers: organizationCustomers || null,
//     isLoading,
//     error,
//     refetch,
//   };
// }

export function useOrganizationCustomers({
  Page,
  PageSize,
  StartDate,
  EndDate,
  Search,
  status,
  organizationId,
}: any) {
  const {
    data: organizationCustomers,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "organizationCustomers",
      { Page, PageSize, StartDate, EndDate, Search, status },
    ],
    queryFn: () =>
      apiClient.customers.getOrganizationCustomers({
        organizationId,
        params: { Page, PageSize, StartDate, EndDate, Search, status },
      }),
    enabled: !!organizationId, // Only fetch when customerId is available
  });

  if (error) {
    toast.error("Failed to fetch customer transactions details.");
  }

  return {
    organizationCustomers: organizationCustomers || null,
    isLoading,
    error,
    refetch,
  };
}

export function useDeactivateCustomer() {
  const queryClient = useQueryClient();

  const {
    mutate: deactivateCustomer,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (customerId: string) =>
      apiClient.customers.deactivateCustomer(customerId),
    onSuccess: () => {
      toast.success("Customer deactivated successfully.");
      queryClient.invalidateQueries({
        queryKey: ["customers", "organizationCustomers"],
      });
    },
    onError: () => {
      toast.error("Failed to deactivate customer status.");
    },
  });

  return {
    deactivateCustomer,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useActivateCustomer() {
  const queryClient = useQueryClient();

  const {
    mutate: activateCustomer,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (customerId: string) =>
      apiClient.customers.activateCustomer(customerId),
    onSuccess: () => {
      toast.success("Customer activated successfully.");
      queryClient.invalidateQueries({
        queryKey: ["customers", "organizationCustomers"],
      });
    },
    onError: () => {
      toast.error("Failed to activate customer status.");
    },
  });

  return {
    activateCustomer,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useModificationRequest() {
  const queryClient = useQueryClient();

  const {
    mutate: createModificationRequest,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (data: { message: string; customerId: string }) =>
      apiClient.customers.createModificationRequest(data),
    onSuccess: () => {
      toast.success("Modification request submitted successfully.");
      queryClient.invalidateQueries({
        queryKey: ["customers", "organizationCustomers"],
      });
    },
    onError: () => {
      toast.error("Failed to submit modification request.");
    },
  });

  return {
    createModificationRequest,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useModificationRequests(
  customerId: string,
  params?: Record<string, any>
) {
  const {
    data: modificationRequests,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["modificationRequests", customerId, params],
    queryFn: () =>
      apiClient.customers.getModificationRequests(customerId, params),
    enabled: !!customerId, // Only run query if customerId is provided
  });

  return {
    modificationRequests,
    isLoading,
    error,
    refetch,
  };
}

export function useApproveCorporateCustomer() {
  const queryClient = useQueryClient();

  const {
    mutate: approveCorporateCustomer,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (customerId: string) =>
      apiClient.customers.approveCorporateCustomer(customerId),
    onSuccess: () => {
      toast.success("Corporate customer verification approved successfully.");
      queryClient.invalidateQueries({
        queryKey: ["customers", "organizationCustomers"],
      });
      queryClient.invalidateQueries({
        queryKey: ["customersById"],
      });
    },
    onError: () => {
      toast.error("Failed to approve corporate customer verification.");
    },
  });

  return {
    approveCorporateCustomer,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useVerifyDirectorKyc() {
  const queryClient = useQueryClient();

  const {
    mutate: verifyDirectorKyc,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: ({
      directorId,
      verificationType,
    }: {
      directorId: string;
      verificationType: string;
    }) => apiClient.customers.verifyDirectorKyc(directorId, verificationType),
    onSuccess: () => {
      toast.success("Director verification completed successfully.");
      queryClient.invalidateQueries({
        queryKey: ["customers", "organizationCustomers", "corporateCustomers"],
      });
    },
    onError: (error: any) => {
      const errorMessage = parseApiError(error);
      const innerMsg = errorMessage.messages[0].match(/"message":"(.*?)"/)[1];
      toast.error(innerMsg || "Failed to verify director details.");
    },
  });

  return {
    verifyDirectorKyc,
    isLoading,
    isError,
    isSuccess,
  };
}
