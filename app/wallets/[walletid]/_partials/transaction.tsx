"use client";
import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { getTransactionColumns } from "@/components/tables/transaction-table/transaction-table-column";
import { AllTransactionTable } from "@/components/tables/transaction-table/all-transaction-table";
import { useWalletTransactions } from "@/hooks/use-transactions";
import { useQueryState } from "nuqs";
import moment from "moment";
import { apiClient } from "@/lib/api-client";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import { toast } from "sonner";

const { CUSTOMER_ROUTE } = routesPath;

interface MapTransactionDataProps {
  id: number;
  transactionReference: string;
  payerId: string;
  currency: string;
  amount: string;
  method: string;
  date: string;
  status: string;
  remarks: string;
  transactionType: string;
}

const INFLOWTABS: Dictionary = {
  all: "all",
  inflow: "inflow",
  outflow: "outflow",
};

const Transaction = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const segments = pathname.split("/");
  const walletId = segments[2]; // Extract the ID

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });

  const [inflowTab, setInflowTab] = useState<any>(INFLOWTABS.all);

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;
  const status = searchParams.get("status");
  const [isInflow, setIsInflow] = useState<any>(true);

  const { walletTransactions, isLoading, error } = useWalletTransactions({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
    status: status,
    walletId,
    IsInflow: isInflow,
  });

  const [table, setTable] = useState<any>();
  const [selectedRows, setSelectedRows] = useState([]);

  const [searchValue, setSearchValue] = useState(search);

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      await apiClient.transactions.exportWalletTransactions({
        Page: page,
        PageSize: pageSize,
        StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
        EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
        Search: search,
        status: status,
        walletId,
        fileType,
        IsInflow: isInflow,
      });
      toast.success("Download started");
    } catch (err) {
      console.log(err);
      toast.error("Failed to export file");
    }
  };

  const onSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setPage("1");
    setSearchValue(e.target.value);
  };

  // Debounce search input before setting query param
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchValue || ""); // Ensure search resets properly
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue]);

  useEffect(() => {
    setIsInflow(
      inflowTab === "all" ? "" : inflowTab === "inflow" ? true : false
    );
  }, [inflowTab]);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const onInflowTabChange = (value: SetStateAction<string>) => {
    setInflowTab(value);
  };

  const mapTransactionData = useMemo(
    () =>
      walletTransactions
        ? walletTransactions?.data?.data?.map(
            (item: MapTransactionDataProps) => {
              return {
                id: item.id,
                transactionRef: item?.transactionReference ?? "-",
                payerId: item?.payerId ?? "-",
                currency: item?.currency ?? "-",
                amount: item?.amount ?? "-",
                method: item?.transactionType === "C" ? "Credit" : "Debit",
                date: moment(item.date).format("DD MMM. YYYY hh:mma") ?? "-",
                status: item?.status ?? "-",
                remarks: item?.remarks ?? "-",
              };
            }
          )
        : [],
    [walletTransactions?.data?.data]
  );

  // drop down menu items
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View customer",
      value: "view",
      onClick: (item: string) => {
        router.push(`${CUSTOMER_ROUTE}/${item}`);
      },
    },
    {
      id: 2,
      title: "Deactivate customer",
      value: "deactivate",
      onClick: (item: any) => {},
    },
  ];

  const tableData = {
    data: mapTransactionData || [],
    onSearch: onSearch,
    // setTable: setTable,
    handleExport: handleExport,
    // query: query,
    setPage,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    pageCount: walletTransactions?.data?.totalPages,
    itemsCount: walletTransactions?.data?.totalCount,
    currentPage: walletTransactions?.data?.page,
    isLoading: isLoading,
    searchValue: setSearchValue,
    setSelectedRows,
    onTabChange: onInflowTabChange,
    tab: inflowTab,
    TABS: INFLOWTABS,
  };

  const columns = useMemo(
    () =>
      getTransactionColumns({
        moreDropdownMenu,
      }),
    []
  );

  return (
    <div>
      <AllTransactionTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default Transaction;
