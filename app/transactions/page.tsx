"use client";
import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { AllTransactionTable } from "@/components/tables/transaction-table/all-transaction-table";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import { useQueryState } from "nuqs";
import { useTransactions } from "@/hooks/use-transactions";
import { useCorporateTransactions } from "@/hooks/use-corporate-transactions";
import moment from "moment";
import { apiClient } from "@/lib/api-client";
import { mockCorporateTransactionsAPI } from "@/lib/mock-data/corporate-transactions";
import { toast } from "sonner";
import DashboardBanner from "@/components/dashboard-banner";
import { getAllTransactionColumns } from "@/components/tables/transaction-table/all-transaction-table-column";
import { CorporateTransactionsTable } from "@/components/tables/transaction-table/corporate-transactions-table";
import TransactionDetailModal from "@/components/modal/transaction-detail-modal";
import RouteGuard from "@/components/route-guard";
import { CustomTab } from "@/components/tab/custom-tab";

const TABS: Dictionary = {
  all: "all",
  inflow: "inflow",
  outflow: "outflow",
};

const TRANSACTION_TYPES: Dictionary = {
  individual: "individual",
  corporate: "corporate",
};

interface MapTransactionDataProps {
  id: number;
  transactionReference: string;
  currency: string;
  amount: string;
  method: string;
  date: string;
  utcDate: string;
  status: string;
  transactionType: string;
  customerWallet: string;
  customerName: string;
  organization: string;
  payerId: string;
  remarks: string;
}

const Transactions = () => {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");

  const [selectedRows, setSelectedRows] = useState([]);
  const [isInflow, setIsInflow] = useState<string | boolean>(true);
  const [tab, setTab] = useState<any>(TABS.all);
  const [transactionType, setTransactionType] = useState<string>(
    TRANSACTION_TYPES.individual
  );

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");
  const [transactionId, setTransactionId] = useState<string | undefined>("");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;

  const { transactions, isLoading, error } = useTransactions({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
    status: status || "",
    IsInflow: isInflow,
  });

  const { data: corporateTransactions, isLoading: isCorporateLoading } =
    useCorporateTransactions({
      search: search || "",
      status: status || "",
      transactionType: tab === TABS.all ? "" : tab,
      startDate: startDate || "",
      endDate: endDate || "",
      page: page || "1",
      pageSize: pageSize || "10",
    });

  const [searchValue, setSearchValue] = useState(search);
  const [openTransactionModal, setOpenTransactionModal] = useState(false);

  const onSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setPage("1");
    setSearchValue(e.target.value);
  };

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      if (transactionType === TRANSACTION_TYPES.corporate) {
        // Export corporate transactions
        await mockCorporateTransactionsAPI.exportCorporateTransactions({
          search,
          status,
          transactionType: tab === TABS.all ? "" : tab,
          startDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
          endDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
          page,
          pageSize,
        });
        toast.success("Corporate transactions export started");
      } else {
        // Export individual transactions
        await apiClient.transactions.exportAllTransactions({
          Page: page,
          PageSize: pageSize,
          StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
          EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
          Search: search,
          status: status,
          IsInflow: isInflow,
          fileType,
        });
        toast.success("Individual transactions export started");
      }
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
    setIsInflow(tab === "all" ? "" : tab === "inflow" ? true : false);
  }, [tab]);

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  const onTransactionTypeChange = (value: SetStateAction<string>) => {
    setTransactionType(value);
  };

  const mapTransactionData = useMemo(
    () =>
      transactions
        ? transactions?.data?.data?.map((item: MapTransactionDataProps) => {
            return {
              id: item.id,
              primaryData: {
                id: item?.id,
                status:
                  item?.status?.toLocaleLowerCase() === "active"
                    ? "Successful"
                    : "Unsuccessful",
              },
              transactionRef: item?.transactionReference ?? "-",
              transactionType: item?.transactionType ?? "-",
              method: item?.transactionType === "C" ? "Credit" : "Debit",
              customerName: item?.customerName ?? "-",
              customerWallet: item?.customerWallet ?? "-",
              currency: item?.currency ?? "-",
              amount: item?.amount ?? "-",
              payerId: item?.payerId ?? "-",
              organization: item.organization ?? "-",
              date: moment(item?.utcDate).format("DD MMM. YYYY hh:mma") ?? "-",
              status:
                item?.status?.toLocaleLowerCase() === "active"
                  ? "Successful"
                  : "Unsuccessful",
              remarks: item?.remarks ?? "-",
            };
          })
        : [],
    [transactions]
  );

  const mapCorporateTransactionData = useMemo(
    () => corporateTransactions?.data?.data || [],
    [corporateTransactions]
  );

  // drop down menu items
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View",
      value: "view",
      onClick: (item: { id: string; status: string }) => {
        setOpenTransactionModal(true);
        setTransactionId(item?.id);
      },
    },
  ];

  const tableData = {
    data: mapTransactionData || [],
    onSearch: onSearch,
    // setTable: setTable,
    // query: query,
    handleExport: handleExport,
    setStartDate,
    setEndDate,
    setPage,
    endDate,
    startDate,
    pageCount: transactions?.data?.totalPages,
    itemsCount: transactions?.data?.totalCount,
    currentPage: transactions?.data?.page,
    isLoading: isLoading,
    searchValue: setSearchValue,
    setSelectedRows,
    onTabChange,
    tab,
    TABS,
    transactionType,
  };

  const columns = useMemo(
    () =>
      getAllTransactionColumns({
        moreDropdownMenu,
      }),
    []
  );

  return (
    <RouteGuard>
      <div className="mt-8">
        <DashboardBanner
          headingText="Transactions"
          helperText="An overview of all transactions across multiple merchants and currencies."
        />
        <div className="px-10 my-8">
          {/* Main Transaction Type Tabs */}
          {/* <CustomTab
            tabs={[
              {
                id: 1,
                label: "INDIVIDUAL TRANSACTIONS",
                value: TRANSACTION_TYPES.individual,
              },
              {
                id: 2,
                label: "CORPORATE TRANSACTIONS",
                value: TRANSACTION_TYPES.corporate,
              },
            ]}
            onTabChange={onTransactionTypeChange}
            tab={transactionType}
            className="w-full grid-cols-2 bg-transparent border-b rounded-none py-0"
            itemClassName={
              "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold shadow-none"
            }
          /> */}

          <TransactionDetailModal
            setOpen={setOpenTransactionModal}
            open={openTransactionModal}
            transactionId={transactionId}
          />

          {/* Render appropriate table based on transaction type */}
          {transactionType === TRANSACTION_TYPES.individual ? (
            <AllTransactionTable tableData={tableData} columns={columns} />
          ) : (
            <CorporateTransactionsTable
              transactions={mapCorporateTransactionData}
              onViewTransaction={(transaction) => {
                setOpenTransactionModal(true);
                setTransactionId(transaction.id);
              }}
            />
          )}
        </div>
      </div>
    </RouteGuard>
  );
};

export default Transactions;
