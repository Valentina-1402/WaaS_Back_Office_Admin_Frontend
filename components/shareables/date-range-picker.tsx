"use client";

import React, { useEffect, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar, Filter, Search, Upload, X, Loader2 } from "lucide-react";

import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Button } from "../ui/button";
import useQueryParams from "@/hooks/useQueryParams";
import { format, isAfter, startOfDay } from "date-fns";
import { DateRange } from "react-day-picker";

type DateRangePickerProps = {
  onChange?: (range: {
    startDate: string | null;
    endDate: string | null;
  }) => void;
  queryStartKey?: string;
  queryEndKey?: string;
  shouldUpdateQueryParams?: boolean;
  startDate?: string | null;
  endDate?: string | null;
};

const DateRangePicker = ({
  onChange,
  queryStartKey = "startDate",
  queryEndKey = "endDate",
  shouldUpdateQueryParams = true,
  startDate: externalStartDate,
  endDate: externalEndDate,
}: DateRangePickerProps) => {
  const { getQueryParam, setQueryParams } = useQueryParams();
  const [date, setDate] = useState<DateRange>({
    from: undefined,
    to: undefined,
  });

  const handleDateSelect = (selectedDate: DateRange | undefined) => {
    if (!selectedDate) return;

    setDate(selectedDate);

    // const startDate = selectedDate?.from
    //   ? new Date(selectedDate.from).toISOString().split("T")[0]
    //   : null;
    // const endDate = selectedDate?.to
    //   ? new Date(selectedDate.to).toISOString().split("T")[0]
    //   : null;

    const startDate = selectedDate?.from
      ? format(selectedDate.from, "yyyy-MM-dd")
      : null;
    const endDate = selectedDate?.to
      ? format(selectedDate.to, "yyyy-MM-dd")
      : null;

    if (shouldUpdateQueryParams) {
      setQueryParams({
        [queryStartKey]: startDate,
        [queryEndKey]: endDate,
      });
    }

    onChange?.({ startDate, endDate });
  };

  const clearDate = () => {
    setDate({ from: undefined, to: undefined });

    if (shouldUpdateQueryParams) {
      setQueryParams({
        [queryStartKey]: null,
        [queryEndKey]: null,
      });
    }

    onChange?.({ startDate: null, endDate: null });
  };

  useEffect(() => {
    if (externalStartDate || externalEndDate) {
      setDate({
        from: externalStartDate ? new Date(externalStartDate) : undefined,
        to: externalEndDate ? new Date(externalEndDate) : undefined,
      });
      onChange?.({
        startDate: externalStartDate || null,
        endDate: externalEndDate || null,
      });
      return;
    }

    if (!shouldUpdateQueryParams) return;

    const start = getQueryParam(queryStartKey);
    const end = getQueryParam(queryEndKey);

    if (start || end) {
      setDate({
        from: start ? new Date(start) : undefined,
        to: end ? new Date(end) : undefined,
      });
      onChange?.({ startDate: start, endDate: end });
    } else {
      setDate({ from: undefined, to: undefined });
      onChange?.({ startDate: null, endDate: null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalStartDate, externalEndDate]);

  const disableFutureDates = (currentDate: Date) => {
    return isAfter(startOfDay(currentDate), startOfDay(new Date()));
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="h-8 rounded-[0.5rem] border-border-two bg-background px-3.5 py-2"
        >
          <span className="text-sm font-normal text-primary-text">
            {date.from && format(date.from, "MMM d") + " - "}
            {date.to && format(date.to, "MMM d")}
          </span>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto p-0 border border-gray-200 shadow-sm rounded-[15px]"
        align="start"
      >
        <CalendarComponent
          initialFocus
          mode="range"
          defaultMonth={date?.from || undefined}
          selected={date || undefined}
          onSelect={handleDateSelect}
          numberOfMonths={2}
          disabled={disableFutureDates}
        />

        <Button className="bg-primary rounded-[15px] m-4" onClick={clearDate}>
          Clear Calendar
        </Button>
      </PopoverContent>
    </Popover>
  );
};

export default DateRangePicker;
