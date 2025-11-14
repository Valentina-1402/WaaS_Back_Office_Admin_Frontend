import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Calendar, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Organization,
  Customer,
  TopPerformingWallet,
  TopOrganization,
} from "./types";
import {
  useTopPerformingWallets,
  useTopOrganizations,
} from "@/hooks/use-dashboard";
import { CustomTable } from "@/components/tables/custom-table";
import {
  getTopOrganizationsColumns,
  getTopPerformingWalletsColumns,
  getTransactionVolumeColumns,
  getTransactionValueColumns,
} from "./table-columns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";
import moment from "moment";

interface TablesSectionProps {
  topOrganizations: TopOrganization[];
  topCustomers: Customer[];
}

export default function TablesSection() {
  const [ownerType, setOwnerType] = useState<
    "organizationWallet" | "customerWallet" | "all"
  >("all");
  const [organizationsPageSize, setOrganizationsPageSize] = useState(10);
  const [walletsPageSize, setWalletsPageSize] = useState(10);
  const [walletsMetric, setWalletsMetric] = useState<
    "balance" | "volume" | "value"
  >("balance");
  const [walletStatus, setWalletStatus] = useState<"all" | "open" | "closed">(
    "all"
  );
  const [organizationsMetric, setOrganizationsMetric] = useState<
    | "customerWallets"
    | "customerBalance"
    | "transactionVolume"
    | "transactionValue"
    | "cards"
  >("customerWallets");
  const [startDate, setStartDate] = useState<string | undefined>(undefined);
  const [endDate, setEndDate] = useState<string | undefined>(undefined);

  const {
    data: topPerformingWallets,
    isLoading: isLoadingWallets,
    error: walletsError,
  } = useTopPerformingWallets({
    ownerType,
    count: walletsPageSize,
    sortBy: walletsMetric === "balance" ? undefined : walletsMetric,
    walletType: walletStatus,
    startDate: startDate
      ? moment(startDate, "YYYY-MM-DD").format("DD-MM-YYYY")
      : "",
    endDate: endDate ? moment(endDate, "YYYY-MM-DD").format("DD-MM-YYYY") : "",
  });

  const {
    data: topOrganizationsData,
    isLoading: isLoadingOrganizations,
    error: organizationsError,
  } = useTopOrganizations({
    organizationsMetric,
    count: organizationsPageSize,
  });

  const handleOwnerTypeChange = (
    value: "organizationWallet" | "customerWallet" | "all"
  ) => {
    setOwnerType(value);
  };

  const handleWalletsMetricChange = (value: "balance" | "volume" | "value") => {
    setWalletsMetric(value);
    // Reset filters when switching to balance metric since they won't be visible
    if (value === "balance") {
      setWalletStatus("all");
      setStartDate(undefined);
      setEndDate(undefined);
    }
  };

  const handleWalletStatusChange = (value: "all" | "open" | "closed") => {
    setWalletStatus(value);
  };

  const handleOrganizationsMetricChange = (
    value:
      | "customerWallets"
      | "customerBalance"
      | "transactionVolume"
      | "transactionValue"
      | "cards"
  ) => {
    setOrganizationsMetric(value);
  };

  const handleOrganizationsPageSizeChange = (pageSize: number) => {
    setOrganizationsPageSize(pageSize);
  };

  const handleWalletsPageSizeChange = (pageSize: number) => {
    setWalletsPageSize(pageSize);
  };

  // No need for useDataTable - we're using CustomTable with direct data

  // The useTopOrganizations and useTopPerformingWallets hooks will automatically refetch
  // when organizationsPageSize or walletsPageSize changes due to the queryKey dependency
  return (
    <div>
      <div className="grid grid-cols-1 gap-6">
        {/* Top Organizations Table */}
        <div
          className="flex items-center justify-between mb-2 mt-6"
          id="top-organizations-section"
        >
          <div className="flex items-center gap-2">
            <h3
              className="text-lg font-semibold"
              id="top-organizations-heading"
            >
              Top Organisations
            </h3>
            <DropdownMenu>
              <DropdownMenuTrigger
                asChild
                className="rounded-[8px] border border-[#B1ABA0]"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  {organizationsMetric === "customerWallets"
                    ? "Total Customer Wallets"
                    : organizationsMetric === "customerBalance"
                    ? "Total Customer Wallet Balance"
                    : organizationsMetric === "transactionVolume"
                    ? "Transaction Volume"
                    : organizationsMetric === "transactionValue"
                    ? "Transaction Value"
                    : "Cards"}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-[8px]">
                <DropdownMenuItem
                  onClick={() =>
                    handleOrganizationsMetricChange("customerWallets")
                  }
                >
                  Total Customer Wallets
                </DropdownMenuItem>
                {/* <DropdownMenuItem
                  onClick={() =>
                    handleOrganizationsMetricChange("customerBalance")
                  }
                >
                  Total Customer Wallet Balance
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() =>
                    handleOrganizationsMetricChange("transactionVolume")
                  }
                >
                  Transaction Volume
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() =>
                    handleOrganizationsMetricChange("transactionValue")
                  }
                >
                  Transaction Value
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleOrganizationsMetricChange("cards")}
                >
                  Cards
                </DropdownMenuItem> */}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger
                asChild
                className="rounded-[8px] border border-[#B1ABA0]"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  {organizationsPageSize} rows
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-[8px]">
                <DropdownMenuItem
                  onClick={() => handleOrganizationsPageSizeChange(10)}
                >
                  10 rows
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleOrganizationsPageSizeChange(25)}
                >
                  25 rows
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleOrganizationsPageSizeChange(50)}
                >
                  50 rows
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleOrganizationsPageSizeChange(100)}
                >
                  100 rows
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            {/* <DropdownMenu>
              <DropdownMenuTrigger
                asChild
                className="rounded-[8px] border border-[#B1ABA0]"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Export
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-[8px]">
                <DropdownMenuItem>CSV</DropdownMenuItem>
                <DropdownMenuItem>PDF</DropdownMenuItem>
                <DropdownMenuItem>Excel</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu> */}

            {/* <Button
              variant="outline"
              size="sm"
              className="rounded-[8px] border border-[#B1ABA0]"
            >
              <Calendar className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 rounded-[8px] border border-[#B1ABA0]"
            >
              Last 90 Days
              <ChevronDown className="h-4 w-4" />
            </Button> */}
          </div>
        </div>
        <div className="w-full">
          <CustomTable
            data={topOrganizationsData?.data || []}
            columns={getTopOrganizationsColumns()}
            isLoading={isLoadingOrganizations}
            isError={!!organizationsError}
            errorMessage={
              organizationsError?.message || "Error loading organizations"
            }
            emptyMessage="No organizations found"
            skeletonRows={organizationsPageSize}
          />
        </div>

        {/* Top Performing Wallets Table */}
        <div
          className="flex items-center justify-between mb-2 mt-6"
          id="top-wallets-section"
        >
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold" id="top-wallets-heading">
              Top Performing Wallets
            </h3>
            <DropdownMenu>
              <DropdownMenuTrigger
                asChild
                className="rounded-[8px] border border-[#B1ABA0]"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  {ownerType === "all"
                    ? "All Wallets"
                    : ownerType === "organizationWallet"
                    ? "Organization Wallets"
                    : "Customer Wallets"}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-[8px]">
                <DropdownMenuItem onClick={() => handleOwnerTypeChange("all")}>
                  All Wallets
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleOwnerTypeChange("organizationWallet")}
                >
                  Organization Wallets
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleOwnerTypeChange("customerWallet")}
                >
                  Customer Wallets
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger
                asChild
                className="rounded-[8px] border border-[#B1ABA0]"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  {walletsMetric === "balance"
                    ? "Total Wallet Balance"
                    : walletsMetric === "volume"
                    ? "Transaction Volume"
                    : "Transaction Value"}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-[8px]">
                <DropdownMenuItem
                  onClick={() => handleWalletsMetricChange("balance")}
                >
                  Total Wallet Balance
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleWalletsMetricChange("volume")}
                >
                  Transaction Volume
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleWalletsMetricChange("value")}
                >
                  Transaction Value
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Wallet Type Filter - Only show for volume/value metrics */}
            {walletsMetric !== "balance" && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  asChild
                  className="rounded-[8px] border border-[#B1ABA0]"
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    {walletStatus === "all"
                      ? "All"
                      : walletStatus === "open"
                      ? "Open"
                      : "Closed"}
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="rounded-[8px]">
                  <DropdownMenuItem
                    onClick={() => handleWalletStatusChange("all")}
                  >
                    All
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleWalletStatusChange("open")}
                  >
                    Open
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleWalletStatusChange("closed")}
                  >
                    Closed
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Date Range Filter with Calendar - Only show for volume/value metrics */}
            {walletsMetric !== "balance" && (
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2 rounded-[8px] border border-[#B1ABA0]"
                  >
                    <Calendar className="h-4 w-4" />
                    {startDate && endDate
                      ? `${startDate} - ${endDate}`
                      : startDate
                      ? `${startDate} - End date`
                      : endDate
                      ? `Start date - ${endDate}`
                      : "Select date range"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto p-0 border border-gray-200 shadow-sm rounded-[15px]"
                  align="start"
                >
                  <CalendarComponent
                    initialFocus
                    mode="range"
                    selected={{
                      from: startDate ? new Date(startDate) : undefined,
                      to: endDate ? new Date(endDate) : undefined,
                    }}
                    onSelect={(range: DateRange | undefined) => {
                      if (range?.from) {
                        setStartDate(range.from.toISOString().split("T")[0]);
                      }
                      if (range?.to) {
                        setEndDate(range.to.toISOString().split("T")[0]);
                      }
                    }}
                    numberOfMonths={2}
                  />
                  <div className="p-3 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setStartDate("");
                        setEndDate("");
                      }}
                      className="w-full rounded-[8px]"
                    >
                      Clear dates
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            )}
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger
                asChild
                className="rounded-[8px] border border-[#B1ABA0]"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  {walletsPageSize} rows
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-[8px]">
                <DropdownMenuItem
                  onClick={() => handleWalletsPageSizeChange(10)}
                >
                  10 rows
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleWalletsPageSizeChange(25)}
                >
                  25 rows
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleWalletsPageSizeChange(50)}
                >
                  50 rows
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleWalletsPageSizeChange(100)}
                >
                  100 rows
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            {/* <DropdownMenu>
              <DropdownMenuTrigger
                asChild
                className="rounded-[8px] border border-[#B1ABA0]"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Export
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-[8px]">
                <DropdownMenuItem>CSV</DropdownMenuItem>
                <DropdownMenuItem>PDF</DropdownMenuItem>
                <DropdownMenuItem>Excel</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu> */}

            {/* <Button
              variant="outline"
              size="sm"
              className="rounded-[8px] border border-[#B1ABA0]"
            >
              <Calendar className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 rounded-[8px] border border-[#B1ABA0]"
            >
              Last 90 Days
              <ChevronDown className="h-4 w-4" />
            </Button> */}
          </div>
        </div>
        <div className="w-full">
          {walletsMetric === "balance" ? (
            <CustomTable
              data={topPerformingWallets?.data || []}
              columns={getTopPerformingWalletsColumns()}
              isLoading={isLoadingWallets}
              isError={!!walletsError}
              errorMessage={walletsError?.message || "Error loading wallets"}
              emptyMessage="No wallets found"
              skeletonRows={walletsPageSize}
            />
          ) : walletsMetric === "volume" ? (
            <CustomTable
              data={topPerformingWallets?.data || []}
              columns={getTransactionVolumeColumns()}
              isLoading={isLoadingWallets}
              isError={!!walletsError}
              errorMessage={walletsError?.message || "Error loading wallets"}
              emptyMessage="No wallets found"
              skeletonRows={walletsPageSize}
            />
          ) : (
            <CustomTable
              data={topPerformingWallets?.data || []}
              columns={getTransactionValueColumns()}
              isLoading={isLoadingWallets}
              isError={!!walletsError}
              errorMessage={walletsError?.message || "Error loading wallets"}
              emptyMessage="No wallets found"
              skeletonRows={walletsPageSize}
            />
          )}
        </div>
      </div>
    </div>
  );
}
