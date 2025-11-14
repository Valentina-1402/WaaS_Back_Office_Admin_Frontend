"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { BreadcrumbNavigation } from "@/components/breadcrumb/breadcrumb-navigation";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "@/components/tables/data-table";
import { ColumnDef } from "@tanstack/react-table";
import moment from "moment";
import { formatNumber } from "@/utils/helpers";
import { TableToolbar } from "@/components/tables/table-toolbar";
import { useQueryState } from "nuqs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { PiBuildingsDuotone } from "react-icons/pi";
import { Separator } from "@/components/ui/separator";
import OverviewGrid from "@/components/overview-grid";
import { useCashbackConfigById } from "@/hooks/use-cashback";
import { toast } from "sonner";

interface CashbackDetailsTransactionRow {
  id: number;
  transactionAmount: number;
  cashbackAmount: number;
  sourceWallet: string;
  accountRewarded: string;
  dateProcessed: string;
}

// Columns specific to the configuration details page table
const getConfigDetailsTransactionColumns =
  (): ColumnDef<CashbackDetailsTransactionRow>[] => [
    {
      id: "no",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">No.</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">{row.index + 1}</p>
      ),
    },
    {
      accessorKey: "transactionAmount",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Tx. Amount</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          &#8358;{formatNumber(row.getValue("transactionAmount"))}
        </p>
      ),
    },
    {
      accessorKey: "cashbackAmount",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">
          Cashback Amount
        </p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          &#8358;{formatNumber(row.getValue("cashbackAmount"))}
        </p>
      ),
    },
    {
      accessorKey: "sourceWallet",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Source Wallet</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("sourceWallet")}
        </p>
      ),
    },
    {
      accessorKey: "accountRewarded",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">
          Account Rewarded
        </p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("accountRewarded")}
        </p>
      ),
    },
    {
      accessorKey: "dateProcessed",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Date Rewarded</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {moment(row.getValue("dateProcessed")).format("DD MMM. YYYY hh:mma")}
        </p>
      ),
    },
  ];

export default function CashbackConfigurationDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  // Fetch configuration details by ID
  const { cashbackConfig, isLoading } = useCashbackConfigById({ id });
  const detail = cashbackConfig?.data ?? cashbackConfig ?? null;

  const configName = detail?.configName ?? "-";
  const organizationName = detail?.organizationName ?? "-";
  const organizationId = detail?.organizationId ?? "-";
  const status = detail?.isActive ? "Active" : "Inactive";
  const dateCreated = detail?.dateCreated ?? "";

  const configInfo = [
    {
      label: "Transaction Types",
      value: Array.isArray(detail?.eligibleTxnTypes)
        ? detail?.eligibleTxnTypes.join(", ")
        : "-",
    },
    { label: "Rate (%)", value: detail?.cashbackRate ?? "-" },
    {
      label: "Min. Amount",
      value:
        detail?.minAmount !== undefined
          ? `₦${formatNumber(detail?.minAmount)}`
          : "-",
    },
    {
      label: "Max. Amount",
      value:
        detail?.maxAmount !== undefined
          ? `₦${formatNumber(detail?.maxAmount)}`
          : "-",
    },
    { label: "Source Account", value: detail?.fundingAccountNumber ?? "-" },
    {
      label: "Source Balance",
      value:
        detail?.cashbackValue !== undefined
          ? `₦${formatNumber(detail?.cashbackValue)}`
          : "-",
    },
  ];

  const metrics = useMemo(() => {
    const volume =
      detail?.transactionVolume ?? detail?.totalTransactionVolume ?? null;
    const value =
      detail?.transactionValue ?? detail?.totalTransactionValue ?? null;
    return [
      {
        label: "CONFIGURATION TRANSACTION VOLUME",
        value: String(volume ?? 0),
      },
      {
        label: "CONFIGURATION TRANSACTION VALUE",
        value: `₦${formatNumber(value ?? 0)}`,
      },
    ];
  }, [detail]);

  const [txData, setTxData] = useState<CashbackDetailsTransactionRow[]>([]);

  // Map API transactions into table rows when detail loads
  useEffect(() => {
    const list = (detail?.cashbackTransactions as any[]) || [];
    if (Array.isArray(list)) {
      const mapped = list.map((item: any, idx: number) => ({
        id: idx + 1,
        transactionAmount: item?.txnAmount ?? 0,
        cashbackAmount: item?.cashbackAmount ?? 0,
        sourceWallet: item?.fundingAccountNumber ?? "-",
        accountRewarded: `${item?.sourceAccountName || ""} ${
          item?.sourceAccountNumber || ""
        }`.trim(),
        dateProcessed: item?.dateCreated ?? item?.dateUpdated ?? "",
      }));
      setTxData(mapped);
    } else {
      setTxData([]);
    }
  }, [detail]);

  const columns = useMemo(() => getConfigDetailsTransactionColumns(), []);

  // Table utilities state and handlers (mirrors main cashback page)
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });
  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });
  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const onSearch = (e: { target: { value: string } }) => {
    setPage("1");
    setSearch(e.target.value);
  };

  const [dateRange, setDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: undefined,
    to: undefined,
  });

  const handleDateRangeChange = (range: {
    from: Date | undefined;
    to: Date | undefined;
  }) => {
    setDateRange(range);
  };
  const handleFilterChange = (filters: any) => {};
  const handleExport = (fileType: string) => {
    // console.log("Exporting cashback transactions as:", fileType);
  };

  const statusKey = ["success", "pending", "failed"];
  const initialFilters = {
    status: { success: false, pending: false, failed: false },
  };

  // Create Cashback Transaction form state
  const [createForm, setCreateForm] = useState({
    transactionAmount: "",
    sourceWallet: "",
    accountRewarded: "",
    dateProcessed: moment().toISOString(),
  });

  const handleCreateChange = (field: string, value: string) => {
    setCreateForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCreateSubmit = () => {
    const txnAmount = Number(createForm.transactionAmount || 0);
    const newRow: CashbackDetailsTransactionRow = {
      id: txData.length + 1,
      transactionAmount: txnAmount,
      cashbackAmount: Math.round(txnAmount * 0.1),
      sourceWallet: createForm.sourceWallet || "-",
      accountRewarded: createForm.accountRewarded || "-",
      dateProcessed: createForm.dateProcessed || moment().toISOString(),
    };
    setTxData((prev) => [newRow, ...prev]);
  };

  const createTxAction = (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-primary rounded-[15px] px-6">
          Create Cashback Transaction
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create Cashback Transaction</DialogTitle>
          <DialogDescription>
            Fill in the details to record a cashback transaction for this
            configuration.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="transactionAmount">Transaction Amount (₦)</Label>
            <Input
              id="transactionAmount"
              type="number"
              placeholder="e.g. 3000"
              value={createForm.transactionAmount}
              onChange={(e) =>
                handleCreateChange("transactionAmount", e.target.value)
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="sourceWallet">Source Wallet</Label>
            <Input
              id="sourceWallet"
              placeholder="e.g. Jikoko/Checkout ******6539"
              value={createForm.sourceWallet}
              onChange={(e) =>
                handleCreateChange("sourceWallet", e.target.value)
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="accountRewarded">Account Rewarded</Label>
            <Input
              id="accountRewarded"
              placeholder="e.g. James Lee ******6539"
              value={createForm.accountRewarded}
              onChange={(e) =>
                handleCreateChange("accountRewarded", e.target.value)
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="dateProcessed">Date Rewarded</Label>
            <Input
              id="dateProcessed"
              type="datetime-local"
              value={moment(createForm.dateProcessed).format(
                "YYYY-MM-DDTHH:mm"
              )}
              onChange={(e) =>
                handleCreateChange(
                  "dateProcessed",
                  moment(e.target.value).toISOString()
                )
              }
            />
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            className="rounded-[10px]"
            onClick={() =>
              setCreateForm({
                transactionAmount: "",
                sourceWallet: "",
                accountRewarded: "",
                dateProcessed: moment().toISOString(),
              })
            }
          >
            Clear
          </Button>
          <Button
            className="bg-primary rounded-[10px]"
            onClick={handleCreateSubmit}
          >
            Save Transaction
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const { table } = useDataTable<CashbackDetailsTransactionRow>({
    data: txData,
    columns,
    pageCount: 1,
    /* optional props */
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 10,
      },
    },
  });

  const tableData = {
    pageCount: 1,
    itemsCount: txData.length,
    currentPage: Number(page || "1"),
    onChangePage: (newPage: number) => setPage(String(newPage)),
    isLoading: !!isLoading,
  };

  return (
    <div className="px-4 md:px-10 my-8">
      {/* Top breadcrumb with Back */}
      <BreadcrumbNavigation
        paths={[
          { label: "Cashback", href: "/cashback" },
          {
            label: configName || "Cashback",
            href: `/cashback/${id}`,
            isCurrent: true,
          },
        ]}
        onBack={() => router.back()}
      />

      {/* Header section */}
      <div className="mt-6 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#A25A5A] flex items-center justify-center">
            <PiBuildingsDuotone size={25} color="#fff" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{organizationName}</h1>
            <p className="text-xs text-muted-foreground">
              Org. id: {organizationId}
            </p>
          </div>
        </div>

        <div className="text-right">
          <h2 className="text-lg font-semibold">{configName}</h2>
          <div className="flex items-center justify-end gap-3 mt-2">
            <Badge className="bg-green-100 text-green-800" variant="secondary">
              {status}
            </Badge>
            <p className="text-xs text-muted-foreground">
              Date Created: {moment(dateCreated).format("DD MMMM, YYYY")}
            </p>
          </div>
        </div>
      </div>

      {/* Configuration info grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 p-6 border-t border-b border-[#D9D9D9] mt-10">
        {configInfo.map((item) => (
          <div key={item.label}>
            <p className="text-primary-text">{item.label}</p>
            <p className="text-primary-text font-medium mt-2">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Metrics */}

      <OverviewGrid stats={metrics} showIcon={false} />

      {/* Transactions table */}
      <div className="mt-10">
        <DataTable table={table} tableData={tableData}>
          <TableToolbar
            onSearch={onSearch}
            setStartDate={setStartDate}
            setEndDate={setEndDate}
            showExport={txData.length > 0}
            statusKey={statusKey}
            initialFilters={initialFilters}
            setPage={setPage}
            onDateRangeChange={handleDateRangeChange}
            onExport={handleExport}
            onFilterChange={handleFilterChange}
            showFilter={false}
            title={`${configName || "Cashback"} Cashback Transactions`}
          />
        </DataTable>
      </div>
    </div>
  );
}
