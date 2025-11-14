"use client";

import { apiClient } from "@/lib/api-client";
import { useMutation, useQuery } from "@tanstack/react-query";

export function useGetPayoutsTotal(params: Record<string, any>) {
  return useQuery({
    queryKey: ["payoutsTotal", params],
    queryFn: () => apiClient.transactionsMonitoring.getPayoutsTotal(params),
    retry: false,
  });
}

export function useGetInflowsTotal({ date }: { date: string | null }) {
  return useQuery({
    queryKey: ["inflowsTotal", date],
    queryFn: () => apiClient.transactionsMonitoring.getInflowsTotal({ date }),
    retry: false,
  });
}

export function useGetDebitCardTransactionsTotal(params: Record<string, any>) {
  return useQuery({
    queryKey: ["debitCardsTotal", params],
    queryFn: () => apiClient.transactionsMonitoring.getDebitCardsTotal(params),
    retry: false,
  });
}

export function useGetAllPayouts(params: Record<string, any>) {
  return useQuery({
    queryKey: ["allPayouts", params],
    queryFn: () => apiClient.transactionsMonitoring.getAllPayouts(params),
    retry: false,
  });
}

export function useExportAllPayouts() {
  return useMutation({
    mutationFn: ({
      date,
      search,
      page,
      pageSize,
      fileType,
    }: {
      date: string | null;
      search: string | null;
      page: string | null;
      pageSize: string | null;
      fileType: string;
    }) =>
      apiClient.transactionsMonitoring.getAllPayouts({
        date,
        search,
        page,
        pageSize,
        fileType,
      }),
  });
}

export function useGetAllSuccessfulInflows({
  date,
  search,
  page,
  pageSize,
}: {
  date: string | null;
  search: string | null;
  page: string | null;
  pageSize: string | null;
}) {
  return useQuery({
    queryKey: ["allSuccessfulInflows", date, search, page, pageSize],
    queryFn: () =>
      apiClient.transactionsMonitoring.getAllSuccessfulInflows({
        date,
        search,
        page,
        pageSize,
      }),
    retry: false,
  });
}

export function useExportSuccessfulInflows() {
  return useMutation({
    mutationFn: ({
      date,
      search,
      page,
      pageSize,
      fileType,
    }: {
      date: string | null;
      search: string | null;
      page: number | null;
      pageSize: number | null;
      fileType: string;
    }) =>
      apiClient.transactionsMonitoring.getAllSuccessfulInflows({
        date,
        search,
        page,
        pageSize,
        fileType,
      }),
  });
}

export function useGetAllDebitCardTransactions(
  params: Record<string | number, any>
) {
  return useQuery({
    queryKey: ["allDebitCardTransactions", params],
    queryFn: () =>
      apiClient.transactionsMonitoring.getAllCardTransactions(params),
    retry: false,
  });
}

export function useExportAllDebitCardTransactions() {
  return useMutation({
    mutationFn: ({
      date,
      search,
      page,
      pageSize,
      fileType,
    }: {
      date: string | null;
      search: string | null;
      page: number | null;
      pageSize: number | null;
      fileType: string;
    }) =>
      apiClient.transactionsMonitoring.getAllCardTransactions({
        date,
        search,
        page,
        pageSize,
        fileType,
      }),
  });
}

export function useGetInflowsById(id: string | undefined) {
  return useQuery({
    queryKey: ["inflowById", id],
    queryFn: () => apiClient.transactionsMonitoring.getInflowsById(id),
  });
}

export function useGetPayoutById(id: string | undefined) {
  return useQuery({
    queryKey: ["payoutById", id],
    queryFn: () => apiClient.transactionsMonitoring.getPayoutsById(id),
  });
}

export function useGetDebitCardTransactionById(id: string | undefined) {
  return useQuery({
    queryKey: ["debitCardTransactionById", id],
    queryFn: () => apiClient.transactionsMonitoring.getDebitCardById(id),
  });
}
