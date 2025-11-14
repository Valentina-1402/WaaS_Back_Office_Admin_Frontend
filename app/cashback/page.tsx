"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import DashboardBanner from "@/components/dashboard-banner";
import RouteGuard from "@/components/route-guard";
import OverviewGrid from "@/components/overview-grid";
import { AllCashbackTable } from "@/components/tables/cashback-table/all-cashback-table";
import {
  getCashbackConfigColumns,
  getCashbackTransactionColumns,
} from "@/components/tables/cashback-table/cashback-table-column";
import moment from "moment";
import { useQueryState } from "nuqs";
import { PiMoneyWavyDuotone } from "react-icons/pi";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";
import { FileTypeProps } from "@/types/dictionary";
import {
  useCashbackConfigs,
  useCashbackTransactions,
} from "@/hooks/use-cashback";
import { formatNumber } from "@/utils/helpers";

import { Dictionary } from "@/types/dictionary";
import { CustomTab } from "@/components/tab/custom-tab";

const TABS: Dictionary = {
  configurations: "configurations",
  transactions: "transactions",
};

interface CashbackConfigRow {
  id: number;
  organization: string;
  name: string;
  transactionTypes: string;
  ranges: number;
  sourceWallet: string;
  dateCreated: string;
  status: "active" | "inactive";
}

interface CashbackTransactionRow {
  id: string;
  organization: string;
  organizationId: string;
  name: string;
  transactionAmount: number;
  cashbackAmount: number;
  accountRewarded: string;
  dateProcessed: string;
  status: string;
}

export default function CashbackPage() {
  // Manage query params using `nuqs` similar to Organization page
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });
  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });
  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");
  const [configStatusQuery, setConfigStatusQuery] = useQueryState<string[]>(
    "configStatus",
    {
      parse: (value: string) => value.split(","),
    }
  );
  const [txnStatusQuery, setTxnStatusQuery] = useQueryState<string[]>(
    "txnStatus",
    {
      parse: (value: string) => value.split(","),
    }
  );

  const currentPage = Number(page || "1");

  // Active tab state for table selection
  const [cashbackType, setCashbackType] = useState<string>(TABS.configurations);
  const [isExporting, setIsExporting] = useState(false);

  // Fetch cashback configurations
  const configIsActive = useMemo(() => {
    if (!Array.isArray(configStatusQuery) || configStatusQuery.length === 0)
      return true;
    const first = configStatusQuery[0]?.toLowerCase();
    if (first === "active") return true;
    if (first === "inactive") return false;
    return true;
  }, [configStatusQuery]);

  const { cashbackConfigs, isLoading: isLoadingConfigs } = useCashbackConfigs({
    Page: currentPage,
    PageSize: Number(pageSize || "10"),
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search || "",
    isActive: configIsActive,
  });

  // Fetch cashback transactions and summary
  const { cashbackTransactions, isLoading: isLoadingTransactions } =
    useCashbackTransactions({
      Page: currentPage,
      PageSize: Number(pageSize || "10"),
      StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
      EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
      Search: search || "",
      Status:
        Array.isArray(txnStatusQuery) && txnStatusQuery.length
          ? txnStatusQuery.join(",")
          : "",
      enabled: true,
    });

  // Overview stats from transactions API
  const formattedCashbackSummaryData = useMemo(() => {
    const totals = cashbackTransactions?.data ?? null;
    return [
      {
        label: "TOTAL TRransaction Volume",
        value: String(totals?.totalTransactionVolume ?? 0),
      },
      {
        label: "Total Transaction Value",
        value: `₦${formatNumber(totals?.totalTransactionValue ?? 0)}`,
      },
      {
        label: "Total Cashback awarded",
        value: `₦${formatNumber(totals?.totalCashbackAwarded ?? 0)}`,
      },
    ];
  }, [cashbackTransactions]);

  const mapConfigData = useMemo(() => {
    const list = cashbackConfigs?.data?.data ?? [];
    return list.map((item: any) => ({
      id: item.id,
      organization: item.organizationName,
      organizationId: item.organizationId,
      name: item.configName,
      transactionType: Array.isArray(item.eligibleTxnTypes)
        ? item.eligibleTxnTypes.join(", ")
        : "",
      cashbackRate: item.cashbackRate,
      minAmount: item.minAmount,
      maxAmount: item.maxAmount,
      sourceWallet: item.fundingAccountNumber ?? "-",
      dateCreated: item.dateCreated,
      status: item.isActive ? "active" : "inactive",
    }));
  }, [cashbackConfigs]);

  const mapTransactionData: CashbackTransactionRow[] = useMemo(() => {
    const list = cashbackTransactions?.data?.transactions?.data ?? [];
    return list.map((item: any) => ({
      id: item.id,
      organization: item.organizationName,
      organizationId: item.organizationId,
      name: item.configName,
      transactionAmount: item.txnAmount,
      cashbackAmount: item.cashbackAmount,
      accountRewarded: `${item.sourceAccountName || ""} ${
        item.sourceAccountNumber || ""
      }`.trim(),
      dateProcessed: item.dateCreated,
      status: item.status,
    }));
  }, [cashbackTransactions]);

  // Dropdown menu items for actions
  const configDropdownMenu = [
    {
      id: 1,
      title: "View Details",
      value: "view",
      href: (item: any) => `/cashback/${item}`,
    },
  ];

  const txDropdownMenu = [
    {
      id: 1,
      title: "View Details",
      value: "view",
      onClick: (item: Dictionary) => {},
    },
  ];

  // Get columns
  const configColumns = useMemo(
    () => getCashbackConfigColumns({ moreDropdownMenu: configDropdownMenu }),
    [configDropdownMenu]
  );

  const transactionColumns = useMemo(
    () => getCashbackTransactionColumns({ moreDropdownMenu: txDropdownMenu }),
    [txDropdownMenu]
  );

  // Derive active data/columns based on tab
  const activeData =
    cashbackType === TABS.configurations ? mapConfigData : mapTransactionData;
  const activeColumns =
    cashbackType === TABS.configurations ? configColumns : transactionColumns;

  // Debounced onSearch handler to limit URL updates
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onSearch = (e: { target: { value: string } }) => {
    const value = e.target.value;
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = setTimeout(() => {
      setPage("1");
      setSearch(value);
    }, 400);
  };

  useEffect(() => {
    return () => {
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    };
  }, []);

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      setIsExporting(true);
      const baseParams: any = {
        Page: page,
        PageSize: pageSize,
        Search: search || "",
        FileType: fileType,
        fileType: fileType,
      };

      if (startDate) {
        baseParams.StartDate = moment(startDate).format("YYYY-MM-DD");
      }
      if (endDate || startDate) {
        baseParams.EndDate = moment(endDate || startDate).format("YYYY-MM-DD");
      }

      if (cashbackType === TABS.configurations) {
        // Ensure isActive is always boolean as per earlier logic
        baseParams.isActive = configIsActive;
        await apiClient.cashback.exportConfigs(baseParams);
      } else {
        // Transactions use multi-status CSV list if present
        baseParams.Status =
          Array.isArray(txnStatusQuery) && txnStatusQuery.length
            ? txnStatusQuery.join(",")
            : "";
        await apiClient.cashback.exportTransactions(baseParams);
      }

      toast.success("Export started. Your download should begin shortly.");
    } catch (error) {
      console.error(error);
      toast.error("Failed to export data.");
    } finally {
      setIsExporting(false);
    }
  };

  // Table data for AllCashbackTable
  const tableData = {
    data: activeData,
    onSearch,
    setStartDate,
    setEndDate,
    handleExport,
    setPage,
    endDate,
    startDate,
    pageCount:
      cashbackType === TABS.configurations
        ? cashbackConfigs?.data?.totalPages || 1
        : cashbackTransactions?.data?.transactions?.totalPages || 1,
    itemsCount:
      cashbackType === TABS.configurations
        ? cashbackConfigs?.data?.data?.length || 0
        : cashbackTransactions?.data?.transactions?.totalCount ||
          activeData?.length,
    currentPage: currentPage,
    isLoading:
      cashbackType === TABS.configurations
        ? !!isLoadingConfigs
        : !!isLoadingTransactions,
    cashbackType,
    setCashbackType,
    isExporting,
  };

  return (
    <RouteGuard>
      <div className="mt-8">
        <DashboardBanner
          headingText="Cashback"
          helperText="An overview of cashback configurations and transaction history."
        />
        <div className="px-4 md:px-10 my-8">
          {/* Cashback Table */}
          <div className="pt-6">
            <CustomTab
              tabs={[
                {
                  id: 1,
                  label: "Cashback Configurations",
                  value: "configurations",
                },
                {
                  id: 2,
                  label: "Cashback Transactions",
                  value: "transactions",
                },
              ]}
              tab={cashbackType as string}
              onTabChange={(val: any) => {
                // Reset pagination
                setPage("1");
                // Clear shared toolbar filters
                setSearch("");
                setStartDate("");
                setEndDate("");
                // Clear status filters for the destination tab
                if (val === TABS.configurations) {
                  setTxnStatusQuery([]);
                } else if (val === TABS.transactions) {
                  setConfigStatusQuery([]);
                }
                setCashbackType(val);
              }}
              className="w-full grid-cols-2 bg-transparent border-b rounded-none py-0"
              itemClassName={
                "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold shadow-none px-3"
              }
            />
            {cashbackType === "transactions" && (
              <OverviewGrid
                stats={formattedCashbackSummaryData}
                showIcon={false}
              />
            )}

            {/* Keyed by tab to remount toolbar and clear uncontrolled inputs */}
            <AllCashbackTable
              key={cashbackType}
              tableData={tableData}
              columns={activeColumns}
            />
          </div>
        </div>
      </div>
    </RouteGuard>
  );
}
