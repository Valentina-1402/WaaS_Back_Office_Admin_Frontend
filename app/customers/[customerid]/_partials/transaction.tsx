"use client";
import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { AllCustomersTable } from "@/components/tables/customers-table/all-customers-table";
import { getTransactionColumns } from "@/components/tables/transaction-table/transaction-table-column";
import { transactionData } from "../data";
import { AllTransactionTable } from "@/components/tables/transaction-table/all-transaction-table";
import { BalanceCard } from "@/components/cards/balance-card";
import { PiCoinVerticalDuotone, PiWalletDuotone } from "react-icons/pi";
import { CustomTab } from "@/components/tab/custom-tab";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import { useQueryState } from "nuqs";
import { useCustomerTransactions } from "@/hooks/use-transactions";
import moment from "moment";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";

const { CUSTOMER_ROUTE } = routesPath;

const TABS: Dictionary = {
  all: "all",
  usd: "usd",
  ngn: "ngn",
};

const INFLOWTABS: Dictionary = {
  inflow: "inflow",
  outflow: "outflow",
};

interface MapTransactionDataProps {
  id: number;
  transactionReference: string;
  currency: string;
  amount: string;
  method: string;
  date: string;
  status: string;
  transactionType: string;
  customerWallet: string;
  customerName: string;
  Organization: string;
  remarks: string;
}

const Transaction = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const router = useRouter();
  const segments = pathname.split("/");
  const customerId = segments[2]; // Extract the ID

  const currency = searchParams.get("currency");

  const [table, setTable] = useState<any>();
  const [selectedRows, setSelectedRows] = useState([]);
  const [tab, setTab] = useState<string>(currency || TABS.all);
  const [inflowTab, setInflowTab] = useState<any>(INFLOWTABS.all);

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

  const { customerTransactions, isLoading, error } = useCustomerTransactions({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
    customerId,
    status: status,
    IsInflow: isInflow,
  });

  const [searchValue, setSearchValue] = useState(search);

  const onSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setPage("1");
    setSearchValue(e.target.value);
  };

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      await apiClient.transactions.exportCustomerTransactions({
        Page: page,
        PageSize: pageSize,
        StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
        EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
        Search: search,
        customerId,
        status: status,
        fileType,
      });
      toast.success("Download started");
    } catch (err) {
      toast.error("Failed to export file");
    }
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
    setIsInflow(
      inflowTab === "all" ? "" : inflowTab === "inflow" ? true : false
    );
  }, [inflowTab]);

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  const onInflowTabChange = (value: SetStateAction<string>) => {
    setInflowTab(value);
  };

  const mapTransactionData = useMemo(
    () =>
      customerTransactions
        ? customerTransactions?.data?.data?.map(
            (item: MapTransactionDataProps) => {
              return {
                id: item.transactionReference,
                transactionRef: item?.transactionReference ?? "-",
                transactionType: item?.transactionType ?? "-",
                customerName: item?.customerName ?? "-",
                customerWallet: item?.customerWallet ?? "-",
                currency: item?.currency ?? "-",
                amount: item?.amount ?? "-",
                organization: item.Organization ?? "-",
                date: moment(item?.date).format("DD MMM. YYYY hh:mma") ?? "-",
                status: item?.status ?? "-",
                remarks: item?.remarks ?? "-",
              };
            }
          )
        : [],
    [customerTransactions]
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
    setPage,
    // setTable: setTable,
    // query: query,
    handleExport: handleExport,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    pageCount: customerTransactions?.data?.totalPages,
    itemsCount: customerTransactions?.data?.totalCount,
    currentPage: customerTransactions?.data?.page,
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
    <div className="mt-8">
      {/* <div className="flex items-center gap-x-2 mb-3 mt-8">
        <PiCoinVerticalDuotone size={22} color="hsl(var(--primary))" />
        <h3 className="text-base">Currencies</h3>
      </div> */}
      {/* <CustomTab
        tabs={[
          {
            id: 1,
            label: "ALL",
            value: TABS.all,
          },
          {
            id: 2,
            label: "USD",
            value: TABS.usd,
          },
          {
            id: 3,
            label: "NGN",
            value: TABS.ngn,
          },
        ]}
        className={"w-full grid-cols-3"}
        onTabChange={onTabChange}
        tab={tab}
      /> */}
      <AllTransactionTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default Transaction;
