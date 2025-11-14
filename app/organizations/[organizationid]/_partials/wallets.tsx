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
import { AllWalletTable } from "@/components/tables/wallet-table/all-wallet-table";
import {
  useOrganizationCustomerWallets,
  useOrganizationWallets,
} from "@/hooks/use-wallet";
import { getWalletColumns } from "@/components/tables/wallet-table/wallet-table-column";

const { WALLETS_ROUTE } = routesPath;

const TABS: Dictionary = {
  inflow: "inflow",
  outflow: "outflow",
};
interface MapWalletDataProps {
  id: number;
  walletName: string;
  accountNumber: string;
  balance: string;
  customerName: string;
  method: string;
  date: string;
  isOpen: string;
  isRestricted: string;
  ledgerBalance: string;
  overDraft: string;
  dateCreated: string;
  walletTier: string;
  currency: string;
}

const Wallet = () => {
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

  const [isInflow, setIsInflow] = useState(true);

  const currentPage = searchParams.get("Page") || page;
  const status = searchParams.get("status");

  const { organizationCustomerWallets, isLoading, error } =
    useOrganizationCustomerWallets({
      Page: page,
      PageSize: pageSize,
      StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
      EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
      Search: search,
      status: status,
      organizationId,
    });

  const [table, setTable] = useState<any>();
  const [selectedRows, setSelectedRows] = useState([]);

  const [tab, setTab] = useState<string>(TABS.inflow);

  const [searchValue, setSearchValue] = useState(search);

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      await apiClient.wallets.exportAllWallets({
        Page: page,
        PageSize: pageSize,
        StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
        EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
        Search: search,
        status: status,
        organizationId,
        fileType,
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
    setIsInflow(tab === "inflow" ? true : false);
  }, [tab]);

  const moreDropdownMenu = [
    {
      id: 1,
      title: "View Wallet",
      value: "view",
      href: (item: Dictionary) =>
        `/organizations/${organizationId}/customer-wallets/${item}`, // <-- href for Link
    },
  ];

  const mapWalletData = useMemo(
    () =>
      organizationCustomerWallets
        ? organizationCustomerWallets?.data?.data?.map(
            (item: MapWalletDataProps) => {
              return {
                primaryData: {
                  id: item.id,
                  accountNumber: item?.accountNumber ?? "-",
                },
                id: item.id,
                walletName: item?.walletName ?? "-",
                accountNumber: item?.accountNumber ?? "-",
                balance: item?.balance ?? "-",
                customerName: item?.customerName ?? "-",
                currency: item?.currency ?? "-",
                walletTier: item?.walletTier ?? "-",
                date:
                  moment(item.dateCreated).format("DD MMM. YYYY hh:mma") ?? "-",
                isOpen: item?.isOpen ?? "-",
                isRestricted: item?.isRestricted ?? "-",
                ledgerBalance: item?.ledgerBalance ?? "-",
                overDraft: item?.overDraft ?? "-",
              };
            }
          )
        : [],
    [organizationCustomerWallets?.data?.data]
  );

  const tableData = {
    data: mapWalletData || [],
    onSearch: onSearch,
    // setTable: setTable,
    handleExport: handleExport,
    // query: query,
    setPage,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    pageCount: organizationCustomerWallets?.data?.totalPages,
    itemsCount: organizationCustomerWallets?.data?.totalCount,
    currentPage: organizationCustomerWallets?.data?.page,
    isLoading: isLoading,
    searchValue: setSearchValue,
    setSelectedRows,
    onTabChange,
    tab,
    label: "customer",
    TABS,
  };

  const columns = useMemo(() => getWalletColumns({ moreDropdownMenu }), []);

  return (
    <div>
      <AllWalletTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default Wallet;
