"use client";
import React, { useEffect, useState, useMemo } from "react";
import DashboardBanner from "@/components/dashboard-banner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar, Filter, Upload, Plus } from "lucide-react";
import { AllCardsTable } from "@/components/tables/cards-table/all-cards-table";
import { BulkRequestsTable } from "@/components/tables/cards-table/bulk-requests-table";
import RouteGuard from "@/components/route-guard";
import { useQueryState } from "nuqs";
import moment from "moment";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";
import {
  useCards,
  useBulkRequests,
  useBlockedCards,
  useAuditLogs,
  useCardOrganizations,
  useCardRequests,
  useCardRequestDetails,
  useUpdateCardRequestStatus,
} from "@/hooks/use-cards";
import { getCardsTableColumns } from "@/components/tables/cards-table";
import { ProtectedRoute } from "@/components/protected-route";
import { LoadingSpinner } from "@/components/loading-spinner";
import { InviteMerchantModal } from "@/components/modal/invite-merchant-modal";
import { ResendInviteModal } from "@/components/modal/resend-invite-modal";
import { getBulkRequestsTableColumns } from "@/components/tables/cards-table/bulk-requests-table-columns";
import { getBlockedCardsTableColumns } from "@/components/tables/cards-table/blocked-cards-table-columns";
import { getAuditLogsTableColumns } from "@/components/tables/cards-table/audit-logs-table-columns";
import { CardDetailsModal } from "@/components/modal/card-details-modal";
import { CardRequestDetailsModal } from "@/components/modal/card-request-details-modal";
import { FileTypeProps } from "@/types/dictionary";

const TABS = {
  allOrganizations: "all-organizations",
  bulkRequests: "bulk-requests",
  blockedCards: "blocked-cards",
  auditLogs: "audit-logs",
};

const Cards = () => {
  const [tab, setTab] = useQueryState("tab", {
    defaultValue: TABS.allOrganizations,
  });
  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });
  const [searchValue, setSearchValue] = useState(search || "");
  const [isExporting, setIsExporting] = useState(false);

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isResendInviteModalOpen, setIsResendInviteModalOpen] = useState(false);
  const [selectedOrganizationForResend, setSelectedOrganizationForResend] =
    useState<any>(null);
  const [isCardDetailsModalOpen, setIsCardDetailsModalOpen] = useState(false);
  const [selectedCardData, setSelectedCardData] = useState<any>(null);
  const [isCardRequestDetailsModalOpen, setIsCardRequestDetailsModalOpen] =
    useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(
    null
  );

  // Get card organizations data using the new hook
  const {
    cardOrganizations,
    isLoading: cardOrganizationsLoading,
    error: cardOrganizationsError,
  } = useCardOrganizations({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
  });

  // Get bulk requests data using the hook
  const {
    bulkRequests,
    isLoading: bulkRequestsLoading,
    error: bulkRequestsError,
  } = useBulkRequests({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
  });

  // Get blocked cards data using the hook
  const {
    blockedCards,
    isLoading: blockedCardsLoading,
    error: blockedCardsError,
  } = useBlockedCards({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
  });

  // Get audit logs data using the hook
  const {
    auditLogs,
    isLoading: auditLogsLoading,
    error: auditLogsError,
  } = useAuditLogs({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
  });

  // Get card requests data using the new hook
  const {
    cardRequests,
    isLoading: cardRequestsLoading,
    error: cardRequestsError,
  } = useCardRequests({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
  });

  // Get card request details using the new hook
  const {
    cardRequestDetails,
    isLoading: cardRequestDetailsLoading,
    error: cardRequestDetailsError,
  } = useCardRequestDetails(selectedRequestId || "");

  // Use the update card request status hook
  const {
    updateCardRequestStatus,
    isLoading: isUpdatingRequestStatus,
    isSuccess: isUpdateCardRequestSuccess,
  } = useUpdateCardRequestStatus();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    setPage("1");
  };

  const handleViewCardDetails = (card: any) => {
    setSelectedCardData({
      cardPAN: card.cardPAN || "",
      accountNumber: card.accountNumber || "",
      blockReason: card.reason || "No reason provided",
      fullName: card.fullName || card.name || "",
      cardType: card.cardType || "",
      issueDate: card.issueDate || card.date || "",
      expiryDate: card.expiryDate || "",
      status: card.status || "",
    });
    setIsCardDetailsModalOpen(true);
  };

  const handleViewCardRequest = (request: any) => {
    // Set the request ID to fetch details
    setSelectedRequestId(request.id);
    setIsCardRequestDetailsModalOpen(true);
  };

  const handleResendInvite = (organization: any) => {
    setSelectedOrganizationForResend(organization);
    setIsResendInviteModalOpen(true);
  };

  const handleUpdateRequestStatus = async (status: string, message: string) => {
    if (!selectedRequestId) return;

    try {
      // Call the real API to update the request status
      await updateCardRequestStatus({
        requestId: selectedRequestId,
        status: status,
        comments: message,
      });
    } catch (error) {
      console.error("Error updating request status:", error);
      // Error handling is done in the hook
    }
  };

  // Debounce search input before setting query param
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchValue || ""); // Ensure search resets properly
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue, setSearch]);

  // Sync searchValue with search query param when it changes
  useEffect(() => {
    setSearchValue(search || "");
  }, [search]);

  useEffect(() => {
    if (isUpdateCardRequestSuccess) {
      // Close modal and reset state
      setIsCardRequestDetailsModalOpen(false);
      setSelectedRequestId(null);
    }
  }, [isUpdateCardRequestSuccess]);

  const handleExport = async (fileType: FileTypeProps) => {
    setIsExporting(true);
    try {
      const params: any = {
        Page: page,
        PageSize: pageSize,
        Search: search,
        FileType: fileType,
        fileType: fileType,
      };

      if (startDate) {
        params.StartDate = moment(startDate).format("YYYY-MM-DD");
      }
      if (endDate || startDate) {
        params.EndDate = moment(endDate || startDate).format("YYYY-MM-DD");
      }

      // Use appropriate export function based on current tab
      const currentTab = tab || TABS.allOrganizations;
      switch (currentTab) {
        case TABS.allOrganizations:
          await apiClient.cards.exportCardOrganizations(params);
          break;
        case TABS.bulkRequests:
          await apiClient.cards.exportCardRequests(params);
          break;
          // case TABS.blockedCards:
          //   await apiClient.cards.getBlockedCards(params);
          //   break;
          // case TABS.auditLogs:
          //   await apiClient.cards.getAuditLogs(params);
          break;
        default:
          await apiClient.cards.exportCardOrganizations(params);
      }

      toast.success("Export completed successfully.");
    } catch (error) {
      toast.error("Failed to export data.");
    } finally {
      setIsExporting(false);
    }
  };

  // Ensure tab is initialized with a default value if not set
  useEffect(() => {
    if (!tab) {
      setTab(TABS.allOrganizations);
    }
  }, [tab, setTab]);

  const onTabChange = (value: string) => {
    setTab(value);
    setPage("1");
  };

  // Create mapping function for card organization data
  const mapCardOrganizationData = useMemo(
    () =>
      cardOrganizations?.data?.data
        ? cardOrganizations?.data?.data?.data?.map((item: any) => {
            return {
              id: item.id || item.organizationId || "-",
              organization:
                item.organizationName || item.name || item.organization || "-",
              date: item.utcDate
                ? moment(item.utcDate).format("DD MMM. YYYY | hh:mma")
                : "-",
              organizationId: item.organizationId || item.id || "-",
            };
          })
        : [],
    [cardOrganizations?.data?.data]
  );

  // Create mapping function for card requests data
  const mapCardRequestsData = useMemo(
    () =>
      cardRequests?.data?.data
        ? cardRequests?.data?.data?.data?.map((item: any) => {
            return {
              id: item.id || item.requestId || "-",
              organizationId: item.organizationId || item.orgId || "-",
              organization: item.organizationName || item.organization || "-",
              requestAmount: item.requestAmount || item.amount || 0,
              dateRequested: item.utcDate
                ? moment(item.utcDate).format("DD MMM. YYYY at| hh:mma")
                : "-",
              status: item.statusName || "-",
              currency: item.currency || "NGN",
              requestType: item.requestType || item.type || "Bulk Request",
              description: item.description || "-",
              deliveryLocations: item.deliveryLocations || item.locations || 0,
              modificationMessage:
                item.modificationMessage || item.message || "",
              lastUpdatedByUser: item.updatedByUser || "-",
              deliveryAddresses: item.deliveryAddresses || [],
            };
          })
        : [],
    [cardRequests?.data?.data]
  );

  // Update the cardsTableData to use mapped data
  const cardsTableData = {
    data: mapCardOrganizationData,
    onSearch: handleSearch,
    onExport: handleExport,
    TABS,
    onTabChange,
    tab,
    setTab,
    setStartDate,
    setEndDate,
    setPage,
    endDate,
    setSearch,
    startDate,
    pageCount: cardOrganizations?.data?.data?.totalPages || 0,
    itemsCount: cardOrganizations?.data?.data?.totalCount || 0,
    currentPage: cardOrganizations?.data?.data?.page || 1,
    isLoading: cardOrganizationsLoading,
    searchValue: search,
    setSelectedRows: () => {},
    isExporting,
  };

  // Update the bulkRequestsTableData to use mapped API data instead of mock data
  const bulkRequestsTableData = {
    data: mapCardRequestsData,
    onSearch: handleSearch,
    onExport: handleExport,
    TABS,
    onTabChange,
    tab,
    setTab,
    setStartDate,
    setEndDate,
    setPage,
    setSearch,
    endDate: endDate || "",
    startDate: startDate || "",
    pageCount: cardRequests?.data?.totalPages || 0,
    itemsCount: cardRequests?.data?.totalCount || 0,
    currentPage: cardRequests?.data?.page || 1,
    isLoading: cardRequestsLoading,
    searchValue: search,
    setSelectedRows: () => {},
    isExporting,
  };

  const blockedCardsTableData = {
    data: blockedCards?.data?.data || [],
    onSearch: handleSearch,
    onExport: handleExport,
    TABS,
    onTabChange,
    tab,
    setTab,
    setStartDate,
    setEndDate,
    setPage,
    endDate: endDate || "",
    startDate: startDate || "",
    pageCount: blockedCards?.data?.totalPages || 0,
    itemsCount: blockedCards?.data?.totalCount || 0,
    currentPage: blockedCards?.data?.page || 1,
    isLoading: blockedCardsLoading,
    searchValue: search,
    setSelectedRows: () => {},
    isExporting,
  };

  const auditLogsTableData = {
    data: auditLogs?.data?.data || [],
    onSearch: handleSearch,
    onExport: handleExport,
    TABS,
    onTabChange,
    tab,
    setTab,
    setStartDate,
    setEndDate,
    setPage,
    endDate: endDate || "",
    startDate: startDate || "",
    pageCount: auditLogs?.data?.totalPages || 0,
    itemsCount: auditLogs?.data?.totalCount || 0,
    currentPage: auditLogs?.data?.page || 1,
    isLoading: auditLogsLoading,
    searchValue: search,
    setSelectedRows: () => {},
    isExporting,
  };

  const cardsColumns = getCardsTableColumns(handleResendInvite);
  const bulkRequestsColumns = getBulkRequestsTableColumns(
    handleViewCardRequest
  );
  const blockedCardsColumns = getBlockedCardsTableColumns(
    handleViewCardDetails
  );
  const auditLogsColumns = getAuditLogsTableColumns(handleViewCardDetails);

  // Update the modal to use real API data
  const modalRequestData = useMemo(() => {
    if (!cardRequestDetails?.data) return null;

    return {
      id: cardRequestDetails.data.id || "-",
      organizationId: cardRequestDetails.data.organizationId || "-",
      organization:
        cardRequestDetails.data.organizationName ||
        cardRequestDetails.data.organization ||
        "-",
      requestAmount: cardRequestDetails.data.totalCardAmount || 0,
      dateRequested: cardRequestDetails.data.dateRequested
        ? moment(cardRequestDetails.data.dateRequested).format(
            "DD MMM. YYYY | hh:mma"
          )
        : "-",
      status: cardRequestDetails.data.status,
      comment: cardRequestDetails.data.comment || "",
      currency: cardRequestDetails.data.currency || "NGN",
      requestType:
        cardRequestDetails.data.requestType ||
        cardRequestDetails.data.type ||
        "Bulk Request",
      description: cardRequestDetails.data.description || "-",
      deliveryLocations: cardRequestDetails.data.deliveryAddresses.length || 0,
      modificationMessage:
        cardRequestDetails.data.modificationMessage ||
        cardRequestDetails.data.message ||
        "",
      lastUpdatedBy: cardRequestDetails.data.updatedBy || "-",
      lastUpdatedByUser: cardRequestDetails.data.updatedBy || "-",
      deliveryAddresses: cardRequestDetails.data.deliveryAddresses || [],
    };
  }, [cardRequestDetails]);

  return (
    <RouteGuard>
      <div className="mt-8">
        <div className="px-10 relative flex justify-between items-start">
          <div className="">
            <h2 className="text-3xl font-semibold mb-3 relative z-50">
              Card Operations Hub
            </h2>
            <p className="text-sm z-50 relative">
              An overview of all merchants invited to the Card Management System
            </p>
          </div>
          <Button
            className="bg-primary hover:bg-primary text-white px-4 py-2 rounded-[10px] flex items-center gap-2"
            onClick={() => setIsInviteModalOpen(true)}
          >
            <Plus size={16} />
            Invite Merchant
          </Button>
        </div>
        <div className="px-10 my-8 mt-20">
          {/* Tabs */}
          <ProtectedRoute requiredModule="pos">
            {isExporting && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 flex flex-col items-center space-y-4">
                  <LoadingSpinner size="lg" text="Exporting data...." />
                </div>
              </div>
            )}
            {tab === TABS.allOrganizations && (
              <AllCardsTable
                tableData={cardsTableData}
                columns={cardsColumns}
              />
            )}
            {tab === TABS.bulkRequests && (
              <div>
                <AllCardsTable
                  tableData={bulkRequestsTableData}
                  columns={bulkRequestsColumns}
                />
              </div>
            )}
            {tab === TABS.blockedCards && (
              <div>
                <AllCardsTable
                  tableData={blockedCardsTableData}
                  columns={blockedCardsColumns}
                />
              </div>
            )}
            {tab === TABS.auditLogs && (
              <div>
                <AllCardsTable
                  tableData={auditLogsTableData}
                  columns={auditLogsColumns}
                />
              </div>
            )}
          </ProtectedRoute>
        </div>

        {/* Invite Merchant Modal */}
        <InviteMerchantModal
          open={isInviteModalOpen}
          onOpenChange={setIsInviteModalOpen}
        />

        {/* Resend Invite Modal */}
        <ResendInviteModal
          open={isResendInviteModalOpen}
          onOpenChange={setIsResendInviteModalOpen}
          organizationName={selectedOrganizationForResend?.organization}
        />

        {/* Card Details Modal */}
        <CardDetailsModal
          open={isCardDetailsModalOpen}
          onOpenChange={setIsCardDetailsModalOpen}
          cardData={selectedCardData}
        />

        {/* Card Request Details Modal */}
        <CardRequestDetailsModal
          open={isCardRequestDetailsModalOpen}
          onOpenChange={setIsCardRequestDetailsModalOpen}
          requestData={modalRequestData}
          onUpdateStatus={handleUpdateRequestStatus}
          isLoading={cardRequestDetailsLoading}
          isUpdating={isUpdatingRequestStatus}
        />
      </div>
    </RouteGuard>
  );
};

export default Cards;
