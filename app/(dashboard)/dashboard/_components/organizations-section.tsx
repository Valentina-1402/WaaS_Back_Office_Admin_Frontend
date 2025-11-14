import React from "react";
import { Card } from "@/components/ui/card";
import { useGetOrganizationMetrics } from "@/hooks/use-dashboard";
import { formatNumber } from "@/utils/helpers";
import DurationFilter from "@/components/shareables/duration-filter";
import DateRangePicker from "@/components/shareables/date-range-picker";
import MetricCardsSkeleton from "@/components/skeletons/metric-cards-skeleton";

interface OrganizationCardProps {
  title: string;
  value: string;
  dateRange: string;
  growthPercentage?: string;
}

const OrganizationCard: React.FC<OrganizationCardProps> = ({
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

export default function OrganizationsSection() {
  const [params, setParams] = React.useState<{
    startDate: string | null;
    endDate: string | null;
  }>({
    startDate: null,
    endDate: null,
  });
  const [hasUserInteracted, setHasUserInteracted] = React.useState(false);

  const { data, isLoading, error } = useGetOrganizationMetrics({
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

  const organizationCards = [
    {
      title: "Total No. of Orgs",
      value: data?.totalOrganizations || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Active Organisations",
      value: data?.totalActiveOrganizations || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Inactive Organisations",
      value: data?.totalInactiveOrganizations || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Pending Orgs.",
      value: data?.totalPendingApprovalOrganizations || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Approved Orgs.",
      value: data?.totalApprovedOrganizations || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Close Orgs.",
      value: data?.totalClosedOrganizations || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Open Orgs.",
      value: data?.totalOpenOrganizations || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Active Open Orgs.",
      value: data?.totalActiveOpenOrganizations || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Inactive Open Orgs.",
      value: data?.totalInactiveOpenOrganizations || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Active Closed Orgs.",
      value: data?.totalActiveClosedOrganizations || 0,
      dateRange:
        !startDateUsed && !endDateUsed
          ? "Last 3 Months"
          : `${startDateUsed} - ${endDateUsed}`,
    },
    {
      title: "Inactive Closed Orgs.",
      value: data?.totalInactiveClosedOrganizations || 0,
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
      <div className="flex justify-between items-center mb-4  gap-4 flex-wrap">
        <h2 className="text-xl font-semibold text-gray-800">Organizations</h2>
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
          {organizationCards.map((card, index) => (
            <OrganizationCard key={index} {...card} />
          ))}
        </div>
      )}
    </div>
  );
}
