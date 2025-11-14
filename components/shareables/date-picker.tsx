"use client";

import React, { useEffect } from "react";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { PopoverContent } from "@radix-ui/react-popover";
import { format, isAfter, startOfDay } from "date-fns";
import { Calendar } from "lucide-react";
import useQueryParams from "@/hooks/useQueryParams";

type DatePickerProps = {
  onGetSelectedDate?: (date: Date) => void;
  disableDate?: Date;
  className?: string;
  placeholder?: string;
  name?: string;
  dateFormat?: string; // e.g. 'MMM dd, yyyy'
  defaultDate?: Date;
  resetPagination?: boolean; // 👈 optional flag for resetting pagination
};

const DatePicker = ({
  onGetSelectedDate,
  disableDate,
  className,
  placeholder = "Select date",
  name = "date",
  dateFormat = "MMM dd, yyyy",
  defaultDate,
  resetPagination = true,
}: DatePickerProps) => {
  const [date, setDate] = React.useState<Date | undefined>(undefined);
  const [open, setOpen] = React.useState(false);
  const { getQueryParam, setQueryParams } = useQueryParams();

  // 👇 On mount, initialize from query param or fallback to default
  useEffect(() => {
    const queryDate = getQueryParam(name);
    if (queryDate) {
      const parsed = new Date(queryDate);
      if (!isNaN(parsed.getTime())) setDate(parsed);
    } else if (defaultDate) {
      setDate(defaultDate);
      // only set default to URL if not present
      setQueryParams(
        {
          [name]: format(defaultDate, "yyyy-MM-dd'T'00:00:00'Z'"),
        },
        true
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDateSelect = (selectedDate: Date | undefined) => {
    if (!selectedDate) return;
    setDate(selectedDate);

    // trigger callback
    onGetSelectedDate?.(selectedDate);

    // update query param
    const formatted = format(selectedDate, "yyyy-MM-dd'T'00:00:00'Z'");

    const params: Record<string, string | null> = {
      [name]: formatted,
    };

    // ✅ Reset pagination on date change (optional)
    if (resetPagination) {
      params["Page"] = "1";
      params["PageSize"] = "100";
    }

    setQueryParams(params, true);
    setOpen(false);
  };

  const formattedDate = date ? format(date, dateFormat) : placeholder;

  const disableFutureDates = (currentDate: Date) => {
    return isAfter(startOfDay(currentDate), startOfDay(new Date()));
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={`h-11 border-border-two bg-background rounded-[15px] px-4 ${className}`}
        >
          <span className="text-sm font-normal text-primary-text">
            {formattedDate}
          </span>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto p-0 border border-gray-200 shadow-sm rounded-[15px] z-50 bg-white"
        align="start"
      >
        <CalendarComponent
          mode="single"
          selected={date}
          onSelect={handleDateSelect}
          disabled={disableFutureDates}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
};

export default DatePicker;
