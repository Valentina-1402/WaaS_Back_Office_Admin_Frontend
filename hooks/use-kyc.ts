"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";

interface KycQueryParams {
    Page?: string;
    PageSize?: string;
    StartDate?: string;
    EndDate?: string;
    Search?: string;
    status?: string;
}

// export function useKycList(params: KycQueryParams) {
//     const {
//         data: kycList,
//         isLoading,
//         error,
//         refetch,
//     } = useQuery({
//         queryKey: ["kycList", params],
//         queryFn: () => apiClient.kyc.getAll(params),
//     });

//     if (error) toast.error("Failed to fetch KYC data");

//     return {
//         kycList: kycList || [],
//         isLoading,
//         error,
//         refetch,
//     };
// }

export function useKycList() {
    const {
        data,
        isLoading,
        error,
    } = useQuery({
        queryKey: ["kycList"],
        queryFn: async () => {
            const res = await fetch("/api/kyc");
            if (!res.ok) throw new Error("Failed to fetch KYC");
            return res.json();
        },
    });

    return {
        kycList: data?.data || [],
        isLoading,
        error,
    };
}


export function useKycById(id?: string) {
    const {
        data: kyc,
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ["kyc", id],
        queryFn: () => apiClient.kyc.getById(id!),
        enabled: !!id,
    });

    if (error) toast.error("Failed to fetch KYC details");

    return {
        kyc: kyc || null,
        isLoading,
        error,
        refetch,
    };
}

export function useApproveKyc() {
    const queryClient = useQueryClient();

    const {
        mutate: approveKyc,
        isPending: isLoading,
        isSuccess,
        error,
    } = useMutation({
        mutationFn: (id: string) => apiClient.kyc.approve(id),
        onSuccess: () => {
            toast.success("KYC approved successfully");
            queryClient.invalidateQueries({ queryKey: ["kycList"] });
        },
        onError: () => {
            toast.error("Failed to approve KYC");
        },
    });

    return { approveKyc, isLoading, isSuccess, error };
}

export function useRejectKyc() {
    const queryClient = useQueryClient();

    const {
        mutate: rejectKyc,
        isPending: isLoading,
        isSuccess,
        error,
    } = useMutation({
        mutationFn: (id: string) => apiClient.kyc.reject(id),
        onSuccess: () => {
            toast.success("KYC rejected successfully");
            queryClient.invalidateQueries({ queryKey: ["kycList"] });
        },
        onError: () => {
            toast.error("Failed to reject KYC");
        },
    });

    return { rejectKyc, isLoading, isSuccess, error };
}

// export function useExportKyc() {
//   const {
//     mutateAsync: exportKyc,
//     isPending: isLoading,
//   } = useMutation({
//     mutationFn: (params: KycQueryParams & { fileType: string }) =>
//       apiClient.kyc.export(params),
//     onSuccess: () => {
//       toast.success("KYC export started");
//     },
//     onError: () => {
//       toast.error("Failed to export KYC data");
//     },
//   });

//   return { exportKyc, isLoading };
// }
