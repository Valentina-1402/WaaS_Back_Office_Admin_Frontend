"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Calendar, ChevronDown } from "lucide-react";
import useQueryParams from "@/hooks/useQueryParams";
import dayjs from "dayjs";

interface DurationFilterProps {
  onChange?: (range: {
    startDate: string | null;
    endDate: string | null;
  }) => void;
  queryStartKey?: string;
  queryEndKey?: string;
  startDate?: string | null;
  endDate?: string | null;
  shouldUpdateQueryParams?: boolean;
}

const durationOptions = [
  { label: "Yesterday", days: 1 },
  { label: "Last 7 Days", days: 7 },
  { label: "Last Month", days: 30 },
  { label: "Last 3 Months", days: 90 },
  { label: "Last 6 Months", days: 180 },
  { label: "Last Year", days: 365 },
];

const DurationFilter: React.FC<DurationFilterProps> = ({
  onChange,
  queryStartKey = "startDate",
  queryEndKey = "endDate",
  shouldUpdateQueryParams = true,
  startDate: externalStartDate,
  endDate: externalEndDate,
}) => {
  const { getQueryParam, setQueryParams } = useQueryParams();
  const [selected, setSelected] = useState<string>("Last 3 Months");

  const today = dayjs().format("YYYY-MM-DD");

  // Map selection to start/end dates
  const getRangeFromLabel = (label: string) => {
    // if (label === "All time") return { startDate: null, endDate: null };
    const option = durationOptions.find((opt) => opt.label === label);
    if (!option?.days) return { startDate: null, endDate: null };

    // if (label === "Yesterday") {
    //   const yesterday = dayjs().subtract(1, "day").format("YYYY-MM-DD");
    //   return { startDate: yesterday, endDate: yesterday };
    // }

    if (label === "Yesterday") {
      const startDate = dayjs().subtract(1, "day").format("YYYY-MM-DD");
      const endDate = dayjs().format("YYYY-MM-DD");
      return { startDate, endDate };
    }

    const today = dayjs().format("YYYY-MM-DD");

    // Inclusive range → subtract (days - 1)
    const startDate = dayjs()
      .subtract(option.days - 1, "day")
      .format("YYYY-MM-DD");
    return { startDate, endDate: today };
  };

  // Reverse map from URL to label
  const getLabelFromRange = (
    startDate: string | null,
    endDate: string | null
  ) => {
    if (!startDate || !endDate) return "Last 3 Months";

    const diff = Math.abs(dayjs(endDate).diff(dayjs(startDate), "day")) + 1;

    if (
      diff === 1 &&
      dayjs(endDate).isSame(dayjs().subtract(1, "day"), "day")
    ) {
      return "Yesterday";
    }

    // Allow 1-day tolerance
    const matched = durationOptions.find(
      (opt) => Math.abs(opt.days - diff) <= 1
    );

    // return matched?.label || "Custom";
    return (dayjs(endDate).isSame(today, "day") && matched?.label) || "Custom";
  };

  useEffect(() => {
    if (externalStartDate || externalEndDate) {
      const label = getLabelFromRange(
        externalStartDate || null,
        externalEndDate || null
      );
      setSelected(label);
      onChange?.({
        startDate: externalStartDate || null,
        endDate: externalEndDate || null,
      });
      return;
    } else {
      setSelected("Last 3 Months");
    }

    if (!shouldUpdateQueryParams) return;

    const start = getQueryParam(queryStartKey);
    const end = getQueryParam(queryEndKey);

    if (start || end) {
      const label = getLabelFromRange(start, end);
      setSelected(label);
      onChange?.({ startDate: start, endDate: end });
    } else {
      setSelected("Last 3 Months");
      onChange?.({ startDate: null, endDate: null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalStartDate, externalEndDate, shouldUpdateQueryParams]);

  // When user selects a new duration
  const handleSelect = (label: string) => {
    setSelected(label);
    const { startDate, endDate } = getRangeFromLabel(label);

    // ✅ Only update query params if flag is true
    if (shouldUpdateQueryParams) {
      if (startDate && endDate) {
        setQueryParams({ [queryStartKey]: startDate, [queryEndKey]: endDate });
      } else {
        setQueryParams({ [queryStartKey]: null, [queryEndKey]: null });
      }
    }

    onChange?.({ startDate, endDate });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-2 rounded-[8px] border border-[#B1ABA0]"
        >
          <Calendar className="h-4 w-4" />
          {selected}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-32 border-[#B1ABA0] rounded-[8px]">
        {durationOptions.map((option) => (
          <DropdownMenuItem
            key={option.label}
            onClick={() => handleSelect(option.label)}
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DurationFilter;
