import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  CardData,
  BulkRequestData,
  BlockedCardData,
  // AuditLogData,
} from "@/types";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import { parseApiError } from "@/utils/helpers";

interface UseCardsParams {
  Page?: string;
  PageSize?: string;
  StartDate?: string;
  EndDate?: string;
  Search?: string;
  status?: string;
}

interface UseBulkRequestsParams {
  Page?: string;
  PageSize?: string;
  StartDate?: string;
  EndDate?: string;
  Search?: string;
  status?: string;
}

interface UseBlockedCardsParams {
  Page?: string;
  PageSize?: string;
  StartDate?: string;
  EndDate?: string;
  Search?: string;
  status?: string;
}

interface UseAuditLogsParams {
  Page?: string;
  PageSize?: string;
  StartDate?: string;
  EndDate?: string;
  Search?: string;
  action?: string;
}

interface InviteCardUserData {
  email: string;
  organizationId: string;
}

interface UseCardOrganizationsParams {
  Page?: string;
  PageSize?: string;
  StartDate?: string;
  EndDate?: string;
  FileType?: string;
  IsActive?: boolean;
  CustomerType?: string;
  OrganizationId?: string;
  IsCorporateVerified?: string;
  Search?: string;
  Status?: string;
}

interface UseOrganizationCardsParams {
  organizationId: string;
  Page?: string;
  PageSize?: string;
  StartDate?: string;
  EndDate?: string;
  FileType?: string;
  IsBlocked?: boolean;
  IsActive?: boolean;
  Search?: string;
}

interface BlockCardData {
  organizationId: string;
  cardNumber: string;
  accountNumber: string;
}

interface UseCardRequestsParams {
  Page?: string;
  PageSize?: string;
  StartDate?: string;
  EndDate?: string;
  FileType?: string;
  IsActive?: boolean;
  CustomerType?: string;
  OrganizationId?: string;
  IsCorporateVerified?: string;
  Search?: string;
  Status?: string;
}

interface UpdateCardRequestData {
  requestId: string;
  status: string;
  comments: string;
}

export const useCards = ({
  Page = "1",
  PageSize = "10",
  StartDate = "",
  EndDate = "",
  Search = "",
  status = "",
}: UseCardsParams) => {
  const {
    data: cards,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["cards", Page, PageSize, StartDate, EndDate, Search, status],
    queryFn: async () => {
      const params: Record<string, any> = {
        Page,
        PageSize,
        ...(StartDate && { StartDate }),
        ...(EndDate && { EndDate }),
        ...(Search && { Search }),
        ...(status && { status }),
      };

      return apiClient.cards.getAll(params);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    cards: cards ? { data: cards } : null,
    isLoading,
    error: error ? error.message : null,
    refetch,
  };
};

export const useBulkRequests = ({
  Page = "1",
  PageSize = "10",
  StartDate = "",
  EndDate = "",
  Search = "",
  status = "",
}: UseBulkRequestsParams) => {
  const {
    data: bulkRequests,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "bulk-requests",
      Page,
      PageSize,
      StartDate,
      EndDate,
      Search,
      status,
    ],
    queryFn: async () => {
      const params: Record<string, any> = {
        Page,
        PageSize,
        ...(StartDate && { StartDate }),
        ...(EndDate && { EndDate }),
        ...(Search && { Search }),
        ...(status && { status }),
      };

      // Use mock API for now
      const response = await fetch(
        `/api/cards/bulk-requests?${new URLSearchParams(params)}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch bulk requests");
      }
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    bulkRequests: bulkRequests?.data ? { data: bulkRequests.data } : null,
    isLoading,
    error: error ? error.message : null,
    refetch,
  };
};

export const useBlockedCards = ({
  Page = "1",
  PageSize = "10",
  StartDate = "",
  EndDate = "",
  Search = "",
  status = "",
}: UseBlockedCardsParams) => {
  const {
    data: blockedCards,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "blocked-cards",
      Page,
      PageSize,
      StartDate,
      EndDate,
      Search,
      status,
    ],
    queryFn: async () => {
      const params: Record<string, any> = {
        Page,
        PageSize,
        ...(StartDate && { StartDate }),
        ...(EndDate && { EndDate }),
        ...(Search && { Search }),
        ...(status && { status }),
      };

      return apiClient.cards.getBlockedCards(params);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    blockedCards: blockedCards?.data ? { data: blockedCards.data } : null,
    isLoading,
    error: error ? error.message : null,
    refetch,
  };
};

export const useAuditLogs = ({
  Page = "1",
  PageSize = "10",
  StartDate = "",
  EndDate = "",
  Search = "",
  action = "",
}: UseAuditLogsParams) => {
  const {
    data: auditLogs,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "audit-logs",
      Page,
      PageSize,
      StartDate,
      EndDate,
      Search,
      action,
    ],
    queryFn: async () => {
      const params: Record<string, any> = {
        Page,
        PageSize,
        ...(StartDate && { StartDate }),
        ...(EndDate && { EndDate }),
        ...(Search && { Search }),
        ...(action && { action }),
      };

      // Use mock API for now
      const response = await fetch(
        `/api/cards/audit-logs?${new URLSearchParams(params)}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch audit logs");
      }
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    auditLogs: auditLogs?.data ? { data: auditLogs.data } : null,
    isLoading,
    error: error ? error.message : null,
    refetch,
  };
};

export const useCardOrganizations = ({
  Page = "1",
  PageSize = "10",
  StartDate = "",
  EndDate = "",
  FileType = "",
  IsActive,
  CustomerType = "",
  OrganizationId = "",
  IsCorporateVerified = "",
  Search = "",
  Status = "",
}: UseCardOrganizationsParams) => {
  const {
    data: cardOrganizations,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "card-organizations",
      Page,
      PageSize,
      StartDate,
      EndDate,
      FileType,
      IsActive,
      CustomerType,
      OrganizationId,
      IsCorporateVerified,
      Search,
      Status,
    ],
    queryFn: async () => {
      const params: Record<string, any> = {
        Page,
        PageSize,
        ...(StartDate && { StartDate }),
        ...(EndDate && { EndDate }),
        ...(FileType && { FileType }),
        ...(IsActive !== undefined && { IsActive }),
        ...(CustomerType && { CustomerType }),
        ...(OrganizationId && { OrganizationId }),
        ...(IsCorporateVerified && { IsCorporateVerified }),
        ...(Search && { Search }),
        ...(Status && { Status }),
      };

      return apiClient.cards.getCardOrganizations(params);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    cardOrganizations: cardOrganizations ? { data: cardOrganizations } : null,
    isLoading,
    error: error ? error.message : null,
    refetch,
  };
};

export const useOrganizationCards = ({
  organizationId,
  Page = "1",
  PageSize = "10",
  StartDate = "",
  EndDate = "",
  FileType = "",
  IsBlocked,
  IsActive,
  Search = "",
}: UseOrganizationCardsParams) => {
  const {
    data: organizationCards,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "organization-cards",
      organizationId,
      Page,
      PageSize,
      StartDate,
      EndDate,
      FileType,
      IsBlocked,
      IsActive,
      Search,
    ],
    queryFn: async () => {
      const params: Record<string, any> = {
        organizationId,
        Page,
        PageSize,
        ...(StartDate && { StartDate }),
        ...(EndDate && { EndDate }),
        ...(FileType && { FileType }),
        ...(IsBlocked !== undefined && { IsBlocked }),
        ...(IsActive !== undefined && { IsActive }),
        ...(Search && { Search }),
      };

      return apiClient.cards.getCardList(params);
    },
    enabled: !!organizationId, // Only run query if organizationId is provided
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    organizationCards: organizationCards ? { data: organizationCards } : null,
    isLoading,
    error: error ? error.message : null,
    refetch,
  };
};

export const useCardInvite = () => {
  const queryClient = useQueryClient();

  const {
    mutate: inviteCardUser,
    isPending: isLoading,
    isSuccess,
    error,
  } = useMutation({
    mutationFn: (data: InviteCardUserData) =>
      apiClient.cards.inviteCardUser(data),
    onSuccess: () => {
      toast.success("Card user invitation sent successfully!");
      // Invalidate cards list to refresh the data
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  return {
    inviteCardUser,
    isLoading,
    isSuccess,
    error,
  };
};

export const useBlockCard = () => {
  const queryClient = useQueryClient();

  const {
    mutate: blockCard,
    isPending: isLoading,
    isSuccess,
    error,
  } = useMutation({
    mutationFn: (data: BlockCardData) => apiClient.cards.blockCard(data),
    onSuccess: () => {
      toast.success("Card blocked successfully!");
      // Invalidate organization cards list to refresh the data
      queryClient.invalidateQueries({ queryKey: ["organization-cards"] });
      queryClient.invalidateQueries({ queryKey: ["blocked-cards"] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  return {
    blockCard,
    isLoading,
    isSuccess,
    error,
  };
};

export const useCardStats = (organizationId: string) => {
  const {
    data: cardStats,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["card-stats", organizationId],
    queryFn: () => apiClient.cards.getCardCount(organizationId),
    enabled: !!organizationId, // Only run query if organizationId is provided
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    cardStats: cardStats || null,
    isLoading,
    error: error ? error.message : null,
    refetch,
  };
};

export const useCardRequests = ({
  Page = "1",
  PageSize = "10",
  StartDate = "",
  EndDate = "",
  FileType = "",
  IsActive,
  CustomerType = "",
  OrganizationId = "",
  IsCorporateVerified = "",
  Search = "",
  Status = "",
}: UseCardRequestsParams) => {
  const {
    data: cardRequests,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "card-requests",
      Page,
      PageSize,
      StartDate,
      EndDate,
      FileType,
      IsActive,
      CustomerType,
      OrganizationId,
      IsCorporateVerified,
      Search,
      Status,
    ],
    queryFn: async () => {
      const params: Record<string, any> = {
        Page,
        PageSize,
        ...(StartDate && { StartDate }),
        ...(EndDate && { EndDate }),
        ...(FileType && { FileType }),
        ...(IsActive !== undefined && { IsActive }),
        ...(CustomerType && { CustomerType }),
        ...(OrganizationId && { OrganizationId }),
        ...(IsCorporateVerified && { IsCorporateVerified }),
        ...(Search && { Search }),
        ...(Status && { Status }),
      };

      return apiClient.cards.getCardRequests(params);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    cardRequests: cardRequests ? { data: cardRequests } : null,
    isLoading,
    error: error ? error.message : null,
    refetch,
  };
};

export const useCardRequestDetails = (id: string) => {
  const {
    data: cardRequestDetails,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["card-request-details", id],
    queryFn: () => apiClient.cards.getCardRequestDetails(id),
    enabled: !!id, // Only run query if id is provided
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    cardRequestDetails: cardRequestDetails || null,
    isLoading,
    error: error ? error.message : null,
    refetch,
  };
};

export const useUpdateCardRequestStatus = () => {
  const queryClient = useQueryClient();

  const {
    mutate: updateCardRequestStatus,
    isPending: isLoading,
    isSuccess,
    error,
  } = useMutation({
    mutationFn: (data: UpdateCardRequestData) =>
      apiClient.cards.updateCardRequestStatus(data),
    onSuccess: () => {
      toast.success("Card request status updated successfully!");
      // Invalidate card requests list and details to refresh the data
      queryClient.invalidateQueries({ queryKey: ["card-requests"] });
      queryClient.invalidateQueries({ queryKey: ["card-request-details"] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  return {
    updateCardRequestStatus,
    isLoading,
    isSuccess,
    error,
  };
};

export const useResendCardInvite = () => {
  const queryClient = useQueryClient();

  const {
    mutate: resendCardInvite,
    isPending: isLoading,
    isSuccess,
    error,
  } = useMutation({
    mutationFn: (email: string) => apiClient.cards.resendCardInvite(email),
    onSuccess: () => {
      toast.success("Card user invitation resent successfully!");
      // Invalidate card organizations list to refresh the data
      queryClient.invalidateQueries({ queryKey: ["card-organizations"] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  return {
    resendCardInvite,
    isLoading,
    isSuccess,
    error,
  };
};
