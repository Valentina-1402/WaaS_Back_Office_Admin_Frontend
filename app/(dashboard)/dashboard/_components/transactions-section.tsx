import React from "react";
import { Card } from "@/components/ui/card";
import DateRangePicker from "@/components/shareables/date-range-picker";
import DurationFilter from "@/components/shareables/duration-filter";
import { useGetTransactionMetrics } from "@/hooks/use-dashboard";
import { formatNumber } from "@/utils/helpers";
import MetricCardsSkeleton from "@/components/skeletons/metric-cards-skeleton";

interface TransactionCardProps {
  title: string;
  value: string;
  dateRange: string;
  growthPercentage?: string;
}

const TransactionCard: React.FC<TransactionCardProps> = ({
  title,
  value,
  dateRange,
  growthPercentage,
}) => (
  <Card className="p-6 rounded-[12px] min-h-[130px] border border-[#E4E4E4]">
    <div className="h-full flex flex-col justify-between">
      <div className="flex justify-between items-center w-full">
        <p className="text-sm text-gray-600">{title}</p>
        <div className="flex items-center gap-2 bg-[#3FC7001A] rounded-[12px]">
          {growthPercentage && (
            <span className="text-xs text-[#3FC700] px-2 py-1">
              {growthPercentage}
            </span>
          )}
        </div>
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-gray-500">{dateRange}</p>
    </div>
  </Card>
);

export default function TransactionsSection() {
  const [params, setParams] = React.useState<{
    startDate: string | null;
    endDate: string | null;
  }>({
    startDate: null,
    endDate: null,
  });
  const [hasUserInteracted, setHasUserInteracted] = React.useState(false);

  const { data, isLoading, error } = useGetTransactionMetrics({
    startDate: params?.startDate,
    endDate: params?.endDate,
  });

  const startDateUsed = hasUserInteracted
    ? params?.startDate
    : data?.startDateUsed?.split("T")[0] || null;

  const endDateUsed = hasUserInteracted
    ? params?.endDate
    : data?.endDateUsed?.split("T")[0] || null;

  const transactionCards = [
    {
      title: "Total Inflow Volume",
      value: data?.totalInflowVolume || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Total Inflow Value",
      value: `₦ ${formatNumber(data?.totalInflowValue || 0)}`,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Total Payout Volume",
      value: data?.totalPayoutVolume || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Total Payout Value",
      value: `₦ ${formatNumber(data?.totalPayoutValue || 0)}`,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Wallet to Wallet Volume",
      value: data?.totalWalletToWalletVolume || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Wallet to Wallet Value",
      value: `₦ ${formatNumber(data?.totalWalletToWalletValue || 0)}`,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "NIN Charge Volume",
      value: data?.totalNINChargeVolume || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "NIN Charge Value",
      value: `₦ ${formatNumber(data?.totalNINChargeValue || 0)}`,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "BVN Charge Volume",
      value: data?.totalBVNChargeVolume || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "BVN Charge Value",
      value: `₦ ${formatNumber(data?.totalBVNChargeValue || 0)}`,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Address Charge Volume",
      value: data?.totalAddressChargeVolume || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Address Charge Value",
      value: `₦ ${formatNumber(data?.totalAddressChargeValue || 0)}`,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "KYC Charge Volume",
      value: data?.totalKYCChargeVolume || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "KYC Charge Value",
      value: `₦ ${formatNumber(data?.totalKYCChargeValue || 0)}`,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Stamp Duty Tx. Volume",
      value: data?.totalStampDutyChargeVolume || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Stamp Duty Tx. Value",
      value: `₦ ${formatNumber(data?.totalStampDutyChargeValue || 0)}`,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Card Tx. Volume",
      value: data?.totalDebitCardTransactionVolume || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Card Tx. Value",
      value: `₦ ${formatNumber(data?.totalDebitCardTransactionValue || 0)}`,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
  ];

  const onDurationChange = (params: {
    startDate: string | null;
    endDate: string | null;
  }) => {
    setParams(params);
    setHasUserInteracted(true);
  };

  const onRangeChange = (params: {
    startDate: string | null;
    endDate: string | null;
  }) => {
    setParams(params);
    setHasUserInteracted(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4 gap-4 flex-wrap">
        <h2 className="text-xl font-semibold text-gray-800">Transactions</h2>
        <div className="flex items-center gap-2 flex-wrap">
          <DateRangePicker
            startDate={startDateUsed}
            endDate={endDateUsed}
            onChange={onRangeChange}
            shouldUpdateQueryParams={false}
          />

          <DurationFilter
            startDate={startDateUsed}
            endDate={endDateUsed}
            onChange={onDurationChange}
            shouldUpdateQueryParams={false}
          />
        </div>
      </div>

      {isLoading ? (
        <MetricCardsSkeleton />
      ) : error ? (
        // Error state
        <div className="col-span-4 text-center py-8 text-red-500">
          Error loading balance data. Please try again.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {transactionCards.map((card, index) => (
            <TransactionCard key={index} {...card} />
          ))}
        </div>
      )}
    </div>
  );
}
