import { useState } from "react";
import moment from "moment";
import type { DateRange } from "react-day-picker";

export interface FilterState {
  status?: {
    completed?: boolean;
    pending?: boolean;
    failed?: boolean;
  };
  amountRange?: [number, number];
  transactionType?: {
    purchase?: boolean;
    subscription?: boolean;
    transfer?: boolean;
    payment?: boolean;
    income?: boolean;
  };
}

export function useFilters({
  onFilterChange,
  onDateRangeChange,
  setStartDate,
  setEndDate,
  initialFilters,
  setPage,
  singleStatusSelect = false,
}: {
  onFilterChange?: (filters: FilterState) => void;
  onDateRangeChange?: (range: {
    from: Date | undefined;
    to: Date | undefined;
  }) => void;
  setStartDate?: (value: string) => void;
  setEndDate?: (value: string) => void;
  initialFilters: any;
  setPage?: any;
  singleStatusSelect?: boolean;
}) {
  const [filters, setFilters] = useState<any>(initialFilters || { status: {} });

  const [date, setDate] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: undefined,
    to: undefined,
  });

  const activeFilterCount = filters?.status
    ? Object.values(filters?.status)?.filter(Boolean).length
    : 0;

  const activeStatusFilters = Object.entries(filters?.status || {})
    .filter(([_, val]) => val)
    .map(([key]) => key);

  const updateFilters = (newFilters: Partial<FilterState>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFilterChange?.(updatedFilters);
  };

  //   const clearFilters = () => {
  //     const resetFilters: FilterState = {
  //       status: { completed: false, pending: false, failed: false },
  //       amountRange: [0, 5000],
  //       transactionType: {
  //         purchase: false,
  //         subscription: false,
  //         transfer: false,
  //         payment: false,
  //         income: false,
  //       },
  //     };
  //     setFilters(resetFilters);
  //     onFilterChange?.(resetFilters);
  //   };

  const clearFilters = () => {
    const cleared = {
      ...initialFilters,
      status: Object.fromEntries(
        Object.keys(initialFilters.status || {}).map((key) => [key, false])
      ) as Record<any, boolean>,
    };
    setFilters(cleared);
    return cleared;
  };

  const handleStatusChange = (
    status: keyof NonNullable<FilterState["status"]>,
    checked: boolean
  ) => {
    setPage("1");
    if (singleStatusSelect && checked) {
      const cleared = Object.keys(filters.status || {}).reduce(
        (acc: any, key) => ({ ...acc, [key]: false }),
        {}
      );
      updateFilters({
        status: {
          ...cleared,
          [status]: true,
        },
      });
      return;
    }
    updateFilters({
      status: {
        ...filters.status,
        [status]: checked,
      },
    });
  };

  const removeStatusFilter = (status: string) => {
    if (filters.status) {
      updateFilters({
        status: {
          ...filters.status,
          [status]: false,
        },
      });
    }
  };

  const getStatusDisplayName = (status: string) =>
    status.charAt(0).toUpperCase() + status.slice(1);

  const getStatusBadgeColor = (status: string) => {
    const defaultColors = {
      completed: "bg-[#EBF8EB] text-[#34B53A]",
      pending: "bg-yellow-100 text-yellow-800",
      failed: "bg-[#FFEBEA] text-[#FF3A29]",
      active: "bg-green-100 text-green-800",
      inactive: "bg-gray-200 text-gray-700",
    };

    return (
      defaultColors[status as keyof typeof defaultColors] ??
      "bg-gray-100 text-gray-800"
    );
  };

  const handleDateSelect = (range: DateRange | undefined) => {
    if (!range || !range.from) return;

    setPage("1");

    setStartDate?.(moment(range.from).format("YYYY-MM-DD"));
    setEndDate?.(range.to ? moment(range.to).format("YYYY-MM-DD") : "");

    const formatted = { from: range.from, to: range.to || undefined };

    setDate(formatted);
    onDateRangeChange?.(formatted);
  };

  const clearDate = () => {
    setDate({ from: undefined, to: undefined });
    setStartDate?.("");
    setEndDate?.("");
  };

  return {
    filters,
    setFilters,
    updateFilters,
    clearFilters,
    handleStatusChange,
    removeStatusFilter,
    getStatusDisplayName,
    getStatusBadgeColor,
    date,
    setDate,
    handleDateSelect,
    clearDate,
    activeFilterCount,
    activeStatusFilters,
  };
}
