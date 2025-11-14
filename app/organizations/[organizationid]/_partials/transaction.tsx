"use client";
import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { AllCustomersTable } from "@/components/tables/customers-table/all-customers-table";
import { getTransactionColumns } from "@/components/tables/transaction-table/transaction-table-column";
import { transactionData } from "../data";
import { AllTransactionTable } from "@/components/tables/transaction-table/all-transaction-table";
import {
  useOrganizationTransactions,
  useTransactions,
} from "@/hooks/use-transactions";
import { useQueryState } from "nuqs";
import moment from "moment";
import { apiClient } from "@/lib/api-client";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import { toast } from "sonner";

const { CUSTOMER_ROUTE } = routesPath;

const TABS: Dictionary = {
  all: "all",
  inflow: "inflow",
  outflow: "outflow",
};
interface MapTransactionDataProps {
  id: number;
  transactionReference: string;
  payerId: string;
  currency: string;
  amount: string;
  method: string;
  date: string;
  status: string;
  transactionType: string;
  remarks: string;
}

const Transaction = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const segments = pathname.split("/");
  const organizationId = segments[2]; // Extract the ID

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const [isInflow, setIsInflow] = useState<string | boolean>(true);

  const currentPage = searchParams.get("Page") || page;
  const status = searchParams.get("status");

  const { organizationTransactions, isLoading, error } =
    useOrganizationTransactions({
      Page: page,
      PageSize: pageSize,
      StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
      EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
      Search: search,
      status: status,
      organizationId,
      IsInflow: isInflow,
    });

  const [selectedRows, setSelectedRows] = useState([]);

  const [tab, setTab] = useState<any>(TABS.all);

  const [searchValue, setSearchValue] = useState(search);

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      await apiClient.transactions.exportOrganizationTransactions({
        Page: page,
        PageSize: pageSize,
        StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
        EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
        Search: search,
        status: status,
        organizationId,
        fileType,
        IsInflow: isInflow,
      });
      toast.success("Download started");
    } catch (err) {
      toast.error("Failed to export file");
    }
  };

  const onSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setPage("1");
    setSearchValue(e.target.value);
  };

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  // Debounce search input before setting query param
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchValue || ""); // Ensure search resets properly
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue]);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  useEffect(() => {
    setIsInflow(tab === "all" ? "" : tab === "inflow" ? true : false);
  }, [tab]);

  const mapTransactionData = useMemo(
    () =>
      organizationTransactions
        ? organizationTransactions?.data?.data?.map(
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
    [organizationTransactions?.data?.data]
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
    pageCount: organizationTransactions?.data?.totalPages,
    itemsCount: organizationTransactions?.data?.totalCount,
    currentPage: organizationTransactions?.data?.page,
    isLoading: isLoading,
    searchValue: setSearchValue,
    setSelectedRows,
    onTabChange,
    tab,
    TABS,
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
