"use client";
import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { AllTransactionTable } from "@/components/tables/transaction-table/all-transaction-table";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import { useQueryState } from "nuqs";
import { useTransactions } from "@/hooks/use-transactions";
import moment from "moment";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import DashboardBanner from "@/components/dashboard-banner";
import { getAllTransactionColumns } from "@/components/tables/transaction-table/all-transaction-table-column";
import TransactionDetailModal from "@/components/modal/transaction-detail-modal";
import { useCharges } from "@/hooks/use-charges";
import { AllChargesTable } from "@/components/tables/charges-table/all-charges-table";
import { getChargesColumns } from "@/components/tables/charges-table/charges-table-column";
import { getChargesPageColumns } from "@/components/tables/charges-table/charges-page-table-column";
import { AllChargesPageTable } from "@/components/tables/charges-table/all-charges-page-table";
import RouteGuard from "@/components/route-guard";

const TABS: Dictionary = {
  inflow: "inflow",
  outflow: "outflow",
};

interface MapChargesDataProps {
  id: number;
  productId: string;
  productName: string;
  cap: string;
  amount: string;
  chargeService: string;
  chargeType: string;
  debitCreditIndicator: string;
  status: string;
  dateUpdated: string;
  dateCreated: string;
  percentage: string;
  transactionId: string;
  vat: string;
}

const Transactions = () => {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");

  const [selectedRows, setSelectedRows] = useState([]);
  const [isInflow, setIsInflow] = useState(true);
  const [tab, setTab] = useState<string>(TABS.inflow);

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "25",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");
  const [transactionId, setTransactionId] = useState<string | undefined>("");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;

  const { charges, isLoading, error } = useCharges({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : undefined,
    EndDate:
      endDate || startDate
        ? moment(endDate || startDate).format("YYYY-MM-DD")
        : undefined,
    Search: search,
    status: status || "",
  });

  const [searchValue, setSearchValue] = useState(search);
  const [openTransactionModal, setOpenTransactionModal] = useState(false);

  const onSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setPage("1");
    setSearchValue(e.target.value);
  };

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      const exportParams: any = {
        Page: page,
        PageSize: pageSize,
        Search: search,
        status: status,
        fileType,
      };

      if (startDate) {
        exportParams.StartDate = moment(startDate).format("YYYY-MM-DD");
      }
      if (endDate || startDate) {
        exportParams.EndDate = moment(endDate || startDate).format(
          "YYYY-MM-DD"
        );
      }

      await apiClient.charges.exportAllCharges(exportParams);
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
    setIsInflow(tab === "inflow" ? true : false);
  }, [tab]);

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  const mapChargesData = useMemo(
    () =>
      charges
        ? charges?.data?.data?.map((item: MapChargesDataProps) => {
            return {
              id: item.id,
              primaryData: {
                id: item?.id,
                status: item?.status?.toLocaleLowerCase(),
              },
              cap: item?.cap ?? "-",
              chargeService: item?.chargeService ?? "-",
              transactionType:
                item?.debitCreditIndicator === "C" ? "Credit" : "Debit",
              productId: item?.productId ?? "-",
              productName: item?.productName ?? "-",
              transactionId: item?.transactionId ?? "-",
              percentage: item?.percentage ?? "-",
              amount: item?.amount ?? "-",
              vat: item?.vat ?? "-",
              date:
                moment(item?.dateCreated).format("DD MMM. YYYY hh:mma") ?? "-",
              status: item?.status?.toLocaleLowerCase(),
            };
          })
        : [],
    [charges]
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
    data: mapChargesData || [],
    onSearch: onSearch,
    // setTable: setTable,
    // query: query,
    handleExport: handleExport,
    setStartDate,
    setEndDate,
    setPage,
    endDate,
    startDate,
    pageCount: charges?.data?.totalPages,
    itemsCount: charges?.data?.totalCount,
    currentPage: charges?.data?.page,
    isLoading: isLoading,
    searchValue: setSearchValue,
    setSelectedRows,
    onTabChange,
    tab,
    TABS,
  };

  const columns = useMemo(() => getChargesPageColumns({}), []);

  return (
    <RouteGuard>
      <div className="mt-8">
        <DashboardBanner
          headingText="Charges"
          helperText="An overview of all charges allocated to all the services on the platform."
        />
        <div className="px-10 my-8">
          <AllChargesPageTable tableData={tableData} columns={columns} />
        </div>
      </div>
    </RouteGuard>
  );
};

export default Transactions;
