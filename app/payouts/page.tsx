"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useQueryState } from "nuqs";
import moment from "moment";
import { usePayouts } from "@/hooks/use-payouts";
import { usePayoutAccounts } from "@/hooks/use-payout-accounts";
import { AllPayoutsTable } from "@/components/tables/payouts-table/all-payouts-table";
import { getPayoutsColumns } from "@/components/tables/payouts-table/payouts-table-columns";
import { getDirectPayoutColumns } from "@/components/tables/payouts-table/direct-payout-columns";
import { getSplitPayoutColumns } from "@/components/tables/payouts-table/split-payout-columns";
import { TableToolbar } from "@/components/tables/table-toolbar";
import DashboardBanner from "@/components/dashboard-banner";
import { DataTable } from "@/components/tables/data-table";
import { useDataTable } from "@/hooks/use-data-table";
import { CustomTab } from "@/components/tab/custom-tab";
import { Button } from "@/components/ui/button";
import PayoutActivationRequestModal from "@/components/modal/payout-activation-request-modal";
import { useUpdatePayoutAccountStatus } from "@/hooks/use-payout-accounts";
import SplitPayoutHistoryModal from "@/components/modal/split-payout-history-modal";
import { useSearchParams } from "next/navigation";

const TABS = {
  beneficiaries: "beneficiaries",
  directPayoutHistory: "directPayoutHistory",
  splitPayoutHistory: "splitPayoutHistory",
};

const PayoutsPage = () => {
  const searchParams = useSearchParams();

  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [tab, setTab] = useQueryState("tab", {
    defaultValue: TABS.beneficiaries,
  });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });

  console.log(page);

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });
  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");
  const [status, setStatus] = useQueryState("status", { defaultValue: "all" });
  const currentPage = searchParams.get("Page") || page;

  // Modal states
  const [isPayoutRequestModalOpen, setIsPayoutRequestModalOpen] =
    useState(false);
  const [selectedPayoutAccountId, setSelectedPayoutAccountId] = useState<
    string | undefined
  >(undefined);
  const [isSplitPayoutHistoryModalOpen, setIsSplitPayoutHistoryModalOpen] =
    useState(false);

  const { payouts, isLoading } = usePayouts({
    page,
    pageSize,
    search,
    startDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    endDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    status,
  });

  // Fetch payout accounts for Beneficiaries tab
  const { payoutAccounts, isLoading: isAccountsLoading } = usePayoutAccounts({
    Page: page,
    PageSize: pageSize,
    Search: search,
    Status: status === "all" ? "" : status,
  });

  // Map data for Beneficiaries (Payout Accounts)
  const beneficiariesData = useMemo(
    () =>
      payoutAccounts?.data?.data?.map((item: any) => {
        return {
          id: item?.id ?? item?.organizationId ?? "-",
          organisation: item?.organizationName ?? "-",
          payoutBank: item?.bankName ?? "-",
          payoutAccountNumber: item?.accountNumber ?? "-",
          date: item?.dateCreated
            ? moment(item.dateCreated).format("DD MMM, YYYY")
            : "N/A",
          status: item?.status,
        };
      }) || [],
    [payoutAccounts?.data?.data]
  );

  const data =
    tab === TABS.beneficiaries ? beneficiariesData : payouts?.data?.data || [];
  const currentPageData =
    tab === TABS.beneficiaries
      ? payoutAccounts?.data?.page || 1
      : payouts?.data?.page || 1;
  const totalPages =
    tab === TABS.beneficiaries
      ? payoutAccounts?.data?.totalPages || 1
      : payouts?.data?.totalPages || 1;

  const columns = useMemo(
    () =>
      getPayoutsColumns({
        setIsPayoutRequestModalOpen,
        onPayoutRequest: (item: any) => {
          const id = item?.id;
          if (id) {
            setSelectedPayoutAccountId(id);
          }
          setIsPayoutRequestModalOpen(true);
        },
      }),
    []
  );

  // Direct Payout History columns
  const directPayoutColumns = useMemo(
    () =>
      getDirectPayoutColumns({
        setDropdownItem: (item: any) => {
          // Handle dropdown item selection
        },
        moreDropdownMenu: [
          {
            id: 1,
            title: "Payout Request",
            value: "payout-request",
            onClick: (item: any) => {
              const id = item?.id;
              if (id) {
                setSelectedPayoutAccountId(id);
              }
              setIsPayoutRequestModalOpen(true);
            },
          },
        ],
        onPayoutRequest: (item: any) => {
          const id = item?.id;
          if (id) {
            setSelectedPayoutAccountId(id);
          }
          setIsPayoutRequestModalOpen(true);
        },
      }),
    [setIsPayoutRequestModalOpen]
  );

  // Split Payout History columns
  const splitPayoutColumns = useMemo(
    () =>
      getSplitPayoutColumns({
        setDropdownItem: (item: any) => {
          // Handle dropdown item selection
        },
        moreDropdownMenu: [
          {
            id: 1,
            title: "View Split Payout History",
            value: "view-split-payout-history",
            onClick: () => {
              // Open split payout history modal
              setIsSplitPayoutHistoryModalOpen(true);
              // You can set selected payout data here if needed
            },
          },
        ],
        onPayoutRequest: () => {
          // Open split payout history modal
          setIsSplitPayoutHistoryModalOpen(true);
          // You can set selected payout data here if needed
        },
      }),
    [setIsSplitPayoutHistoryModalOpen]
  );

  const onTabChange = (value: string) => {
    setTab(value);
    setPage("1");
  };

  // Create a table instance for Direct Payout History
  // const { table: directPayoutTable } = useDataTable({
  //   data: mapPayoutData || [],
  //   columns: directPayoutColumns,
  //   pageCount: totalPages,
  //   initialState: {
  //     columnPinning: { right: ["actions"] },
  //   },
  //   getRowId: (originalRow: { id: any }, index: any) =>
  //     `${originalRow.id}-${index}`,
  // });

  // Create a table instance for Split Payout History
  // const { table: splitPayoutTable } = useDataTable({
  //   data: mapPayoutData || [],
  //   columns: splitPayoutColumns,
  //   pageCount: totalPages,
  //   initialState: {
  //     columnPinning: { right: ["actions"] },
  //   },
  //   getRowId: (originalRow: { id: any }, index: any) =>
  //     `${originalRow.id}-${index}`,
  // });

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  // Mutation hook for updating payout account status
  const { updatePayoutAccountStatus, isLoading: isLoadingUpdatePayout } =
    useUpdatePayoutAccountStatus();

  // Handle modal actions
  const handleApproveRequest = () => {
    if (!selectedPayoutAccountId) return;
    updatePayoutAccountStatus(
      { id: selectedPayoutAccountId, status: "Approved" },
      {
        onSuccess: () => {
          setIsPayoutRequestModalOpen(false);
          setSelectedPayoutAccountId(undefined);
        },
      }
    );
  };

  const handleRejectRequest = (reason: string) => {
    if (!selectedPayoutAccountId) return;
    updatePayoutAccountStatus(
      {
        id: selectedPayoutAccountId,
        status: "Rejected",
        rejectionReason: reason,
      },
      {
        onSuccess: () => {
          setIsPayoutRequestModalOpen(false);
          setSelectedPayoutAccountId(undefined);
        },
      }
    );
  };

  return (
    <div className="px-6 py-4">
      <DashboardBanner
        headingText="Payouts"
        helperText="Monitor and manage outgoing payouts"
      />

      <div className="px-10 my-8">
        <AllPayoutsTable
          tableData={{
            data: data || [],
            pageCount: totalPages,
            onSearch: (e: any) => setSearch(e?.target ? e.target.value : e),
            setSelectedRows: () => {},
            isLoading: isAccountsLoading,
            setStartDate: (d: any) =>
              setStartDate(d ? moment(d).format("YYYY-MM-DD") : null),
            setEndDate: (d: any) =>
              setEndDate(d ? moment(d).format("YYYY-MM-DD") : null),
            endDate: endDate ? new Date(endDate) : undefined,
            startDate: startDate ? new Date(startDate) : undefined,
            handleExport: () => {},
            setPage,
            onTabChange,
            currentPage: currentPageData || 1,
            itemsCount:
              tab === TABS.beneficiaries
                ? payoutAccounts?.data?.totalCount ||
                  payoutAccounts?.data?.data?.length ||
                  0
                : payouts?.data?.totalCount || 0,
            tab,
            TABS,
          }}
          columns={
            tab === TABS.directPayoutHistory
              ? directPayoutColumns
              : tab === TABS.splitPayoutHistory
              ? splitPayoutColumns
              : columns
          }
        />

        {/* Payout Activation Request Modal */}
        <PayoutActivationRequestModal
          open={isPayoutRequestModalOpen}
          onOpenChange={() => {
            setIsPayoutRequestModalOpen(false);
            setSelectedPayoutAccountId(undefined);
          }}
          onApprove={handleApproveRequest}
          onReject={handleRejectRequest}
          payoutAccountId={selectedPayoutAccountId}
          isLoading={isLoadingUpdatePayout}
        />
      </div>
    </div>
  );
};

export default PayoutsPage;
