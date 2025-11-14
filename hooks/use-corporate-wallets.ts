import { useQuery } from "@tanstack/react-query";
import { mockCorporateWalletsAPI } from "@/lib/mock-data/corporate-wallets";

interface UseCorporateWalletsProps {
  search?: string;
  status?: string;
  currency?: string;
  startDate?: string;
  endDate?: string;
  page?: string;
  pageSize?: string;
}

export const useCorporateWallets = ({
  search = "",
  status = "",
  currency = "",
  startDate = "",
  endDate = "",
  page = "1",
  pageSize = "10",
}: UseCorporateWalletsProps) => {
  return useQuery({
    queryKey: [
      "corporate-wallets",
      search,
      status,
      currency,
      startDate,
      endDate,
      page,
      pageSize,
    ],
    queryFn: async () => {
      const response = await mockCorporateWalletsAPI.getCorporateWallets({
        search,
        status,
        currency,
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
