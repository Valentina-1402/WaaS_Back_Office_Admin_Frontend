import React from "react";
import { Card } from "@/components/ui/card";
import {
  TrendingUp,
  Building2,
  Users,
  Wallet,
  Calendar,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useWalletBalanceOverview } from "@/hooks/use-dashboard";
import { formatNumber } from "@/utils/helpers";
import { cn } from "@/lib/utils";

interface BalanceCardProps {
  title: string;
  amount: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBgColor: string;
  iconColor: string;
  subtitleColor?: string;
}

const BalanceCard: React.FC<BalanceCardProps> = ({
  title,
  amount,
  subtitle,
  icon,
  iconBgColor,
  iconColor,
  subtitleColor,
}) => (
  <Card className="p-6 rounded-[12px] border border-[#E4E4E4]">
    <div className="">
      <div className="grid gap-y-2">
        <p className="text-sm text-gray-600">{title}</p>
        <p className="text-2xl font-bold">{amount}</p>
        <p className={cn(`text-xs text-gray-500`, subtitleColor)}>{subtitle}</p>
      </div>
    </div>
  </Card>
);

export default function TotalBalancesSection({
  dateRange = "Last 90 Days",
  onDateRangeChange,
}: {
  dateRange?: string;
  onDateRangeChange?: (range: string) => void;
}) {
  const {
    data: walletBalanceOverview,
    isLoading: isLoadingBalanceOverview,
    error: balanceOverviewError,
  } = useWalletBalanceOverview();

  const balanceCards = [
    // {
    //   title: "Total Transactions Today",
    //   amount: "N 125,868.32",
    //   subtitle: "Mar 30, 2025",
    //   icon: <TrendingUp className="h-6 w-6" />,
    //   iconBgColor: "bg-blue-100",
    //   iconColor: "text-blue-600",
    // },
    {
      title: "Total Embedly Bal.",
      amount: walletBalanceOverview?.data?.totalOrganizationWalletBalance
        ? `₦ ${formatNumber(walletBalanceOverview?.data?.combinedTotalBalance)}`
        : "₦ 0.00",
      subtitle: "",
      icon: <Building2 className="h-6 w-6" />,
      iconBgColor: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Total Organization Wallet Bal.",
      amount: walletBalanceOverview?.data?.totalOrganizationWalletBalance
        ? `₦ ${formatNumber(
            walletBalanceOverview?.data?.totalOrganizationWalletBalance
          )}`
        : "₦ 0.00",
      subtitle: walletBalanceOverview?.data?.organizationWalletPercentage
        ? `${walletBalanceOverview?.data?.organizationWalletPercentage}% of total`
        : "Loading...",
      icon: <Users className="h-6 w-6" />,
      iconBgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      subtitleColor:
        walletBalanceOverview?.data?.organizationWalletPercentage >
        walletBalanceOverview?.data?.customerWalletPercentage
          ? "text-green-600"
          : "text-red-600",
    },
    {
      title: "Total Customer Wallet Bal.",
      amount: walletBalanceOverview?.data?.totalCustomerWalletBalance
        ? `₦ ${formatNumber(
            walletBalanceOverview?.data?.totalCustomerWalletBalance
          )}`
        : "₦ 0.00",
      subtitle: walletBalanceOverview?.data?.customerWalletPercentage
        ? `${walletBalanceOverview?.data?.customerWalletPercentage}% of total`
        : "Loading...",
      icon: <Users className="h-6 w-6" />,
      iconBgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      subtitleColor:
        walletBalanceOverview?.data?.customerWalletPercentage >
        walletBalanceOverview?.data?.organizationWalletPercentage
          ? "text-green-600"
          : "text-red-600",
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Total Balances</h2>
        <div className="flex items-center gap-2">
          {/* <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2 rounded-[8px] border border-[#B1ABA0]"
                onClick={() => onDateRangeChange?.(dateRange)}
              >
                <Calendar className="h-4 w-4" />
                {dateRange}
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-32 border-[#B1ABA0] rounded-[8px]">
              <DropdownMenuItem>Weekly</DropdownMenuItem>
              <DropdownMenuItem>Monthly</DropdownMenuItem>
              <DropdownMenuItem>Bi-annual</DropdownMenuItem>
              <DropdownMenuItem>Quarterly</DropdownMenuItem>
              <DropdownMenuItem>Yearly</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu> */}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoadingBalanceOverview ? (
          // Loading skeleton
          Array.from({ length: 4 }).map((_, index) => (
            <Card
              key={index}
              className="p-6 rounded-[12px] border border-[#E4E4E4]"
            >
              <div className="grid gap-y-2">
                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
              </div>
            </Card>
          ))
        ) : balanceOverviewError ? (
          // Error state
          <div className="col-span-4 text-center py-8 text-red-500">
            Error loading balance data. Please try again.
          </div>
        ) : (
          // Actual data
          balanceCards.map((card, index) => (
            <BalanceCard key={index} {...card} />
          ))
        )}
      </div>
    </div>
  );
}
