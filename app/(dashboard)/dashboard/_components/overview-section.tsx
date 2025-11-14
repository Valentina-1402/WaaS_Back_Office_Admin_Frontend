import React from "react";
import { Card } from "@/components/ui/card";
import { useGetOverviewMetrics } from "@/hooks/use-dashboard";
import { formatNumber } from "@/utils/helpers";
import DurationFilter from "@/components/shareables/duration-filter";
import useQueryParams from "@/hooks/useQueryParams";
import DateRangePicker from "@/components/shareables/date-range-picker";
import { Skeleton } from "@/components/ui/skeleton";
import MetricCardsSkeleton from "@/components/skeletons/metric-cards-skeleton";

interface OverviewCardProps {
  title: string;
  value: string;
  dateRange: string;
  growthPercentage?: string;
}

const OverviewCard: React.FC<OverviewCardProps> = ({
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

export default function OverviewSection() {
  const [params, setParams] = React.useState<{
    startDate: string | null;
    endDate: string | null;
  }>({
    startDate: null,
    endDate: null,
  });
  const [hasUserInteracted, setHasUserInteracted] = React.useState(false);

  const { data, isLoading, error } = useGetOverviewMetrics({
    startDate: params?.startDate,
    endDate: params?.endDate,
  });

  // const startDateUsed = data?.startDateUsed?.split("T")[0] || params?.startDate;
  // const endDateUsed = data?.endDateUsed?.split("T")[0] || params?.endDate;

  const startDateUsed = hasUserInteracted
    ? params?.startDate
    : data?.startDateUsed?.split("T")[0] || null;

  const endDateUsed = hasUserInteracted
    ? params?.endDate
    : data?.endDateUsed?.split("T")[0] || null;

  const overviewCards = [
    {
      title: "Total Number of Wallets",
      value: data?.totalNumberOfWallets || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Open Wallets",
      value: data?.totalNumberOfOpenWallets || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Closed Wallets",
      value: data?.totalNumberOfClosedWallets || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Total Debit Cards",
      value: data?.totalDebitAfrigoCards || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Total NFC Cards",
      value: data?.totalNFCTapCards || 0,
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
        <h2 className="text-xl font-semibold text-gray-800">Overview</h2>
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
          {overviewCards.map((card, index) => (
            <OverviewCard key={index} {...card} />
          ))}
        </div>
      )}
    </div>
  );
}
