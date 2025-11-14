import { useQuery } from "@tanstack/react-query";
import { mockCorporateTransactionsAPI } from "@/lib/mock-data/corporate-transactions";

interface UseCorporateTransactionsProps {
  search?: string;
  status?: string;
  transactionType?: string;
  startDate?: string;
  endDate?: string;
  page?: string;
  pageSize?: string;
}

export const useCorporateTransactions = ({
  search = "",
  status = "",
  transactionType = "",
  startDate = "",
  endDate = "",
  page = "1",
  pageSize = "10",
}: UseCorporateTransactionsProps) => {
  return useQuery({
    queryKey: [
      "corporate-transactions",
      search,
      status,
      transactionType,
      startDate,
      endDate,
      page,
      pageSize,
    ],
    queryFn: async () => {
      const response =
        await mockCorporateTransactionsAPI.getCorporateTransactions({
          search,
          status,
          transactionType,
          startDate,
          endDate,
          page: parseInt(page),
          pageSize: parseInt(pageSize),
        });
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};
