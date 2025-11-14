"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import { parseApiError } from "@/utils/helpers";

// export function useFiles(params?: Record<string, any>) {
//   const {
//     data: files,
//     isLoading: isLoadingFiles,
//     error: filesError,
//     refetch: refetchFiles,
//   } = useQuery({
//     queryKey: ["files", params],
//     queryFn: () => apiClient.files.getAll(params),
//   });

//   // Handle errors
//   if (filesError) {
//     toast.error("Failed to fetch organizations.");
//   }

//   return {
//     files: files || [],
//     isLoading: isLoadingFiles,
//     error: filesError,
//     refetch: () => {
//       refetchFiles();
//     },
//   };
// }

export function useOrganizationFiles({
  Page,
  PageSize,
  StartDate,
  EndDate,
  Search,
  organizationId,
}: any) {
  const {
    data: organizationFiles,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "organizationFiles",
      { Page, PageSize, StartDate, EndDate, Search, organizationId },
    ],
    queryFn: () =>
      apiClient.files.getOrganizationFiles({
        organizationId,
        params: { Page, PageSize, StartDate, EndDate, Search },
      }),
    retry: false,
    enabled: !!organizationId, // Only fetch when organizationId is available
  });

  // if (error) {
  //   toast.error("Failed to fetch organization files.");
  // }

  return {
    organizationFiles: !error ? organizationFiles : null,
    isLoading,
    error,
    refetch,
  };
}

export function useBusinessDirectorFiles({
  Page,
  PageSize,
  StartDate,
  EndDate,
  Search,
  organizationId,
}: any) {
  const {
    data: businessDirectorFiles,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "businessDirectorFiles",
      { Page, PageSize, StartDate, EndDate, Search, organizationId },
    ],
    queryFn: () =>
      apiClient.files.getBusinessDirectorFiles({
        organizationId,
        params: { Page, PageSize, StartDate, EndDate, Search },
      }),
    retry: false,
    enabled: !!organizationId, // Only fetch when organizationId is available
  });

  // if (error) {
  //   toast.error("Failed to fetch organization files.");
  // }

  return {
    businessDirectorFiles: !error ? businessDirectorFiles : null,
    isLoading,
    error,
    refetch,
  };
}

// export function useCustomerFiles({
//   Page,
//   PageSize,
//   StartDate,
//   EndDate,
//   Search,
//   customerId,
// }: any) {
//   const {
//     data: customerFiles,
//     isLoading,
//     error,
//     refetch,
//   } = useQuery({
//     queryKey: ["customerFiles", { Page, PageSize, StartDate, EndDate, Search }],
//     queryFn: () =>
//       apiClient.files.getCustomerFiles({
//         customerId,
//         params: { Page, PageSize, StartDate, EndDate, Search },
//       }),
//     enabled: !!customerId, // Only fetch when customerId is available
//   });

//   if (error) {
//     toast.error("Failed to fetch customer files.");
//   }

//   return {
//     customerFiles: customerFiles || null,
//     isLoading,
//     error,
//     refetch,
//   };
// }

export function useApproveFiles(organizationId: string) {
  const queryClient = useQueryClient();

  const {
    mutate: approveFile,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (data: Record<string, any>) =>
      apiClient.files.approveFiles(organizationId, data),
    onSuccess: () => {
      // toast.success("Documents approved successfully.");
      queryClient.invalidateQueries({ queryKey: ["businessDirectorFiles"] });
    },
    onError: (error) => {
      if (error.message) {
        const errorMessage = parseApiError(error);
        toast.error(errorMessage.messages.join(", "));
      } else {
        toast.error("An error occured.");
      }
    },
  });

  return {
    approveFile,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useApproveBusinessName(organizationId: string) {
  const queryClient = useQueryClient();

  const {
    mutate: approveBusinessName,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (data: Record<string, any>) =>
      apiClient.files.approveBusinessName(organizationId, data),
    onSuccess: () => {
      // toast.success("Documents approved successfully.");
      queryClient.invalidateQueries({ queryKey: ["organizationFiles"] });
    },
    onError: (error) => {
      if (error.message) {
        const errorMessage = parseApiError(error);
        toast.error(errorMessage.messages.join(", "));
      } else {
        toast.error("An error occured.");
      }
    },
  });

  return {
    approveBusinessName,
    isLoading,
    isError,
    isSuccess,
  };
}
