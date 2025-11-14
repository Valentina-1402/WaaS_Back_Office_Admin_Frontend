"use client";
import { BreadcrumbNavigation } from "@/components/breadcrumb/breadcrumb-navigation";
import { SinglePageBreadCrumb } from "@/components/breadcrumb/single-page-breadcrumb";
import { BalanceCard } from "@/components/cards/balance-card";
import { BankDetailsCard } from "@/components/cards/bank-details-card";
import { WalletCard } from "@/components/cards/wallet-card";
import { WalletInfoCard } from "@/components/cards/wallet-info-card";
import { AllTransactionTable } from "@/components/tables/transaction-table/all-transaction-table";
import { getWalletTransactionColumns } from "@/components/tables/transaction-table/wallet-transaction-table-column";
import { useWalletTransactions } from "@/hooks/use-transactions";
import { useWalletById } from "@/hooks/use-wallet";
import { apiClient } from "@/lib/api-client";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import routesPath from "@/utils/routes";
import moment from "moment";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useQueryState } from "nuqs";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { toast } from "sonner";

const { ORGANIZATIONS_ROUTE } = routesPath;

const TABS: Dictionary = {
  all: "all",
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
  organization: string;
  payerId: string;
  remarks: string;
}

const OrganizationWallet = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const params = useParams();

  const walletId = params.walletid;

  const router = useRouter();

  const status = searchParams.get("status");

  const ui = searchParams.get("ui");

  const [selectedRows, setSelectedRows] = useState([]);
  const [isInflow, setIsInflow] = useState<string | boolean>(true);
  const [tab, setTab] = useState<any>(TABS.all);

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

  const { wallet, isLoading: isLoadingWallet } = useWalletById(walletId);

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

  const [searchValue, setSearchValue] = useState(search);
  const [openTransactionModal, setOpenTransactionModal] = useState(false);

  const onSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setPage("1");
    setSearchValue(e.target.value);
  };

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      await apiClient.transactions.exportWalletTransactions({
        Page: page,
        PageSize: pageSize,
        StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
        EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
        Search: search,
        status: status,
        IsInflow: isInflow,
        fileType,
        walletId: walletId,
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
    setIsInflow(tab === "all" ? "" : tab === "inflow" ? true : false);
  }, [tab]);

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  const paths = [
    {
      label: "",
      back: true,
      href: ``,
    },
  ];

  const mapTransactionData = useMemo(
    () =>
      walletTransactions
        ? walletTransactions?.data?.data?.map(
            (item: MapTransactionDataProps) => {
              return {
                id: item.id,
                primaryData: {
                  id: item?.id,
                  status: item?.status,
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
                date: moment(item?.date).format("DD MMM. YYYY hh:mma") ?? "-",
                status: item?.status,
                remarks: item?.remarks ?? "-",
              };
            }
          )
        : [],
    [walletTransactions]
  );

  const columns = useMemo(() => getWalletTransactionColumns({}), []);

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
    pageCount: walletTransactions?.data?.totalPages,
    itemsCount: walletTransactions?.data?.totalCount,
    currentPage: walletTransactions?.data?.page,
    isLoading: isLoading,
    searchValue: setSearchValue,
    setSelectedRows,
    onTabChange,
    tab,
    TABS,
  };

  return (
    <div className="px-10 my-8">
      <div className="mb-6 flex gap-x-3 items-center">
        {/* <BreadcrumbNavigation paths={paths} onBack={() => router.back()} /> */}

        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 hover:text-foreground transition-colors"
        >
          <div className="flex items-center justify-center w-5 h-5 rounded-full bg-muted">
            <IoArrowBackCircleOutline className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium">Back</span>
        </button>
        <div className="flex gap-x-1 items-center">
          <span
            className="text-sm text-[#1282A2] cursor-pointer"
            onClick={() => router.back()}
          >
            Organization
          </span>
          <span className="mx-1.5 text-muted-foreground">/</span>
          <span className="text-sm">Wallet</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-x-8 items-stretch justify-between mt-2 md:w-[70%] gap-y-3">
        {/* <BalanceCard
          title="Marketing Balance"
          amount={`NGN ${wallet?.data?.accountDetails?.balance}`}
          incomeToday={wallet?.data?.accountDetails?.todaysIncome}
          type="available"
          isActionable={false}
        /> */}
        <WalletCard
          walletName={wallet?.data?.organizationDetails?.name}
          tierLevel={wallet?.data?.accountDetails?.tierLevel}
          balance={wallet?.data?.accountDetails?.balance}
          creditToday={wallet?.data?.accountDetails?.todaysIncome}
          showAccount={false}
          showButton={false}
        />
        {/* <BankDetailsCard
          title="Bank Details"
          accountNo={wallet?.data?.accountDetails?.accountNumber}
          bankName={wallet?.data?.organizationDetails?.name}
          type="available"
          // dateOpened={`Opened: ${moment(date).format("YYYY-MM-DD")}`}
        /> */}
        <WalletInfoCard
          walletId={walletId}
          accountNumber={wallet?.data?.accountDetails?.accountNumber}
        />
      </div>
      <AllTransactionTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default OrganizationWallet;
