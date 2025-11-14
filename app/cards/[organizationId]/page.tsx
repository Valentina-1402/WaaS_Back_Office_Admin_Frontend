"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Building, Users } from "lucide-react";
import { AllCardsTable } from "@/components/tables/cards-table/all-cards-table";
import RouteGuard from "@/components/route-guard";
import { useQueryState } from "nuqs";
import {
  mockOrganizationStats,
  mockOrganizationCardsData,
} from "@/lib/mock-data/organization-cards";
import { getOrganizationCardsTableColumns } from "@/components/tables/cards-table/organization-cards-table-columns";
import { ProtectedRoute } from "@/components/protected-route";
import { useRouter, useParams } from "next/navigation";
import OverviewGrid from "@/components/overview-grid";
import CardIcon from "@/app/assets/svgs/CardIcon";
import ActiveCardIcon from "@/app/assets/svgs/ActiveCardIcon";
import BlockedCardIcon from "@/app/assets/svgs/BlockedCardIcon";
import ActivationIcon from "@/app/assets/svgs/ActivationIcon";
import { BreadcrumbNavigation } from "@/components/breadcrumb/breadcrumb-navigation";
import { BlockCardModal } from "@/components/modal/block-card-modal";
import { CardDetailsModal } from "@/components/modal/card-details-modal";
import { InviteOrganizationAssistantModal } from "@/components/modal/invite-organization-assistant-modal";
import { OrganizationCardData } from "@/types";
import { useMemo } from "react";
import { useOrganizationCards } from "@/hooks/use-cards";
import moment from "moment";
import { useBlockCard } from "@/hooks/use-cards";
import { useCardStats } from "@/hooks/use-cards";
import RsaHelper from "@/lib/helpers";
import { FileTypeProps } from "@/types/dictionary";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";

const OrganizationCardsPage = () => {
  const params = useParams();
  const organizationId = params?.organizationId as string;
  const organizationName = "Sterling Fintech";
  const router = useRouter();
  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });
  const [searchValue, setSearchValue] = useState(search || "");
  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });
  const [isBlockCardModalOpen, setIsBlockCardModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [selectedCardForBlocking, setSelectedCardForBlocking] =
    useState<OrganizationCardData | null>(null);
  const [isCardDetailsModalOpen, setIsCardDetailsModalOpen] = useState(false);
  const [selectedCardForViewing, setSelectedCardForViewing] =
    useState<OrganizationCardData | null>(null);
  const [isInviteAssistantModalOpen, setIsInviteAssistantModalOpen] =
    useState(false);
  const [isSendingInvite, setIsSendingInvite] = useState(false);

  // Get organization cards data using the new hook
  const {
    organizationCards,
    isLoading: organizationCardsLoading,
    error: organizationCardsError,
  } = useOrganizationCards({
    organizationId,
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
  });

  // Get card statistics using the new hook
  const {
    cardStats,
    isLoading: cardStatsLoading,
    error: cardStatsError,
  } = useCardStats(organizationId);

  // Create mapping function for organization cards data
  const mapOrganizationCardsData = useMemo(
    () =>
      organizationCards?.data?.data
        ? organizationCards?.data?.data?.afrigoCardRequests?.map(
            (item: any) => {
              return {
                id: item.id || item.cardId || "-",
                fullName:
                  item.fullName || item.cardHolderName || item.name || "-",
                accountNumber: item.accountNumber || item.accountNo || "-",
                cardPAN: item.cardPAN || item.cardNumber || "-",
                cardType: item.cardType || "Debit Card",
                issueDate: item.utcDate
                  ? moment(item.utcDate).format("DD MMM. YYYY")
                  : "-",
                expiryDate: item.expiryDate
                  ? moment(item.expiryDate).format("DD MMM. YYYY")
                  : "-",
                status: item.status || "Active",
                organizationId: item.organizationId || organizationId || "-",
                organizationName:
                  item.organizationName || organizationName || "-",
              };
            }
          )
        : [],
    [organizationCards?.data?.data, organizationId, organizationName]
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    setPage("1");
  };

  // // Debounce search input before setting query param
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchValue || ""); // Ensure search resets properly
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue]);

  // Sync searchValue with search query param when it changes
  useEffect(() => {
    setSearchValue(search || "");
  }, [search]);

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

      await apiClient.cards.exportCardList(params);

      toast.success("Export completed successfully.");
    } catch (error) {
      console.log(error);
      toast.error("Failed to export data.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  const handleInviteAssistant = () => {
    setIsInviteAssistantModalOpen(true);
  };

  const handleSendInvite = async (email: string) => {
    setIsSendingInvite(true);
    try {
      // Here you would make an API call to send the invite
      console.log("Sending invite to:", email);

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Close modal and reset state
      setIsInviteAssistantModalOpen(false);

      // Show success message
      alert("Invitation sent successfully!");
    } catch (error) {
      console.error("Error sending invite:", error);
      alert("Failed to send invitation. Please try again.");
    } finally {
      setIsSendingInvite(false);
    }
  };

  const handleBlockCard = (card: OrganizationCardData) => {
    setSelectedCardForBlocking(card);
    setIsBlockCardModalOpen(true);
  };

  const handleViewCardDetails = (card: OrganizationCardData) => {
    setSelectedCardForViewing(card);
    setIsCardDetailsModalOpen(true);
  };

  // Use the block card hook
  const {
    blockCard,
    isLoading: isBlockingCard,
    isSuccess: isBlockingCardSuccess,
  } = useBlockCard();

  const handleConfirmBlockCard = async (data: {
    accountNumber: string;
    cardPan: string;
  }) => {
    if (!selectedCardForBlocking) return;
    const encryptedCardNumber = RsaHelper.embeddlyRsaEncrypt(data.cardPan);
    try {
      // Call the real API to block the card
      await blockCard({
        organizationId: organizationId,
        cardNumber: encryptedCardNumber,
        accountNumber: selectedCardForBlocking.accountNumber,
      });
    } catch (error) {
      console.error("Error blocking card:", error);
      // Error handling is done in the hook
    }
  };

  useEffect(() => {
    if (isBlockingCardSuccess) {
      // Close modal and reset state
      setIsBlockCardModalOpen(false);
      setSelectedCardForBlocking(null);
    }
  }, [isBlockingCardSuccess]);

  // Filter cards based on search
  const filteredCards = mockOrganizationCardsData.filter(
    (card) =>
      card.fullName.toLowerCase().includes(search?.toLowerCase() || "") ||
      card.accountNumber.includes(search || "") ||
      card.cardPAN.includes(search || "")
  );

  // Paginate the filtered cards
  const startIndex = (parseInt(page || "1") - 1) * parseInt(pageSize || "10");
  const endIndex = startIndex + parseInt(pageSize || "10");
  const paginatedCards = filteredCards.slice(startIndex, endIndex);

  // Update the table data to use mapped API data instead of mock data
  const organizationCardsTableData = {
    data: mapOrganizationCardsData,
    onSearch: handleSearch,
    onExport: handleExport,
    TABS: {},
    onTabChange: () => {},
    tab: "",
    setTab: () => {},
    setStartDate,
    isExporting,
    setEndDate,
    setPage,
    endDate: endDate || "",
    startDate: startDate || "",
    setSearch,
    pageCount: organizationCards?.data?.totalPages || 0,
    itemsCount: organizationCards?.data?.totalCount || 0,
    currentPage: organizationCards?.data?.page || parseInt(page || "1"),
    isLoading: organizationCardsLoading,
    searchValue: search,
    setSelectedRows: () => {},
  };

  const organizationCardsColumns = getOrganizationCardsTableColumns(
    handleBlockCard,
    handleViewCardDetails
  );

  // Create stats data for the overview grid
  const statsData = useMemo(() => {
    return [
      {
        label: "Total Cards",
        value: cardStats?.data?.totalCards || 0,
        color: "#725AC1",
        bg: "bg-purple-100",
        iconColor: "#725AC1",
        icon: <CardIcon color="#725AC1" />,
      },
      {
        label: "Active Cards",
        value: cardStats?.data?.activeCards || 0,
        color: "#22C55E",
        bg: "bg-green-100",
        iconColor: "#22C55E",
        icon: <ActiveCardIcon color="#22C55E" />,
      },
      {
        label: "Blocked Cards",
        value: cardStats?.data?.blockedCards || 0,
        color: "#EF4444",
        bg: "bg-red-100",
        iconColor: "#EF4444",
        icon: <BlockedCardIcon color="#EF4444" />,
      },
      {
        label: "Monthly Activations",
        value: cardStats?.data?.monthlyActivations || 0,
        color: "#F97316",
        bg: "bg-orange-100",
        iconColor: "#F97316",
        icon: <ActivationIcon color="#F97316" />,
      },
    ];
  }, [cardStats]);

  return (
    <RouteGuard>
      <div className="mt-8">
        {/* Header Section */}
        <div className="px-10">
          {/* Breadcrumb Navigation */}
          <BreadcrumbNavigation
            paths={[
              {
                label: "Cards",
                href: "/cards",
              },
              {
                label: organizationName,
                href: "",
                isCurrent: true,
              },
            ]}
            onBack={handleBack}
          />

          {/* Organization Info and Actions */}
          <div className="flex items-center justify-between mb-8 mt-10">
            <div className="flex items-center gap-6">
              {/* Organization Info */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center">
                  <Building className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {organizationCards?.data?.data?.organizationName}
                  </h2>
                  <p className="text-sm text-gray-600">
                    Org. Id: {organizationId}
                  </p>
                </div>
              </div>

              {/* Organization Assistants */}
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  {cardStats?.data?.totalCards || "__"} Organisation Assistants
                </span>
              </div>
            </div>

            {/* Invite Assistant Button */}
            {/* <Button
              onClick={handleInviteAssistant}
              className="bg-primary hover:bg-primary text-white px-4 py-2 rounded-[10px] flex items-center gap-2"
            >
              Invite Organisation Assistant
            </Button> */}
          </div>

          {/* KPI Cards */}
          <div className="mb-8">
            <OverviewGrid stats={statsData} />
          </div>
        </div>

        {/* All Cards Table */}
        <div className="px-10">
          <ProtectedRoute requiredModule="pos">
            <AllCardsTable
              tableData={organizationCardsTableData}
              columns={organizationCardsColumns}
              singleOrganization={true}
            />
          </ProtectedRoute>
        </div>
      </div>

      {/* Block Card Modal */}
      <BlockCardModal
        open={isBlockCardModalOpen}
        onOpenChange={setIsBlockCardModalOpen}
        cardData={selectedCardForBlocking}
        onBlockCard={handleConfirmBlockCard}
        isBlocking={isBlockingCard}
      />

      {/* Card Details Modal */}
      <CardDetailsModal
        open={isCardDetailsModalOpen}
        onOpenChange={setIsCardDetailsModalOpen}
        cardData={selectedCardForViewing}
      />

      {/* Invite Organization Assistant Modal */}
      <InviteOrganizationAssistantModal
        open={isInviteAssistantModalOpen}
        onOpenChange={setIsInviteAssistantModalOpen}
        onSendInvite={handleSendInvite}
        isSending={isSendingInvite}
      />
    </RouteGuard>
  );
};

export default OrganizationCardsPage;
