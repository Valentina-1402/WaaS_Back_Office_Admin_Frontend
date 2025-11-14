"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Filter, Search, Upload, X, Loader2 } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { MdCancel } from "react-icons/md";
import moment from "moment";
import { DateRange } from "react-day-picker";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useFilters } from "@/hooks/useFilter";
import StatusFilter from "../status-filter";
import { useQueryState } from "nuqs";

interface SearchFilterToolbarProps {
  onSearch?: any;
  onDateRangeChange?: (range: {
    from: Date | undefined;
    to: Date | undefined;
  }) => void;
  onFilterChange?: (filters: FilterState) => void;
  title?: any;
  actionButton?: boolean;
  showDatePicker?: boolean;
  actionButtonTitle?: string;
  actionButtonIcon?: any;
  setStartDate?: any;
  setEndDate?: any;
  endDate?: string;
  statusKey?: string[];
  startDate?: string;
  onExport?: (item: string) => void;
  initialFilters?: any;
  fileActionButton?: any;
  setPage?: any;
  showFilter?: boolean;
  showFilterButton?: boolean;
  disableDate?: any;
  showExport?: boolean;
  isExporting?: boolean;
  showRangePicker?: boolean;
  singleStatusSelect?: boolean;
  statusQueryKey?: string;
}

interface FilterState {
  status?: {
    completed?: boolean | undefined;
    pending?: boolean | undefined;
    failed?: boolean | undefined;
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

export function TableToolbar({
  onSearch,
  onDateRangeChange,
  onFilterChange,
  actionButton = false,
  setPage,
  title,
  actionButtonTitle,
  actionButtonIcon,
  setStartDate,
  setEndDate,
  endDate,
  startDate,
  statusKey,
  initialFilters,
  fileActionButton,
  showFilterButton = true,
  showFilter = true,
  // setStatus,
  onExport = () => null,
  showExport = true,
  disableDate,
  isExporting = false,
  showRangePicker = true,
  singleStatusSelect = false,
  statusQueryKey = "status",
}: SearchFilterToolbarProps) {
  const {
    filters,
    updateFilters,
    clearFilters,
    handleStatusChange,
    removeStatusFilter,
    getStatusDisplayName,
    getStatusBadgeColor,
    date,
    handleDateSelect,
    clearDate,
    activeFilterCount,
    activeStatusFilters,
  } = useFilters({
    // onFilterChange,
    setStartDate,
    setEndDate,
    onDateRangeChange,
    initialFilters,
    setPage,
    singleStatusSelect,
  });

  const [status, setStatus] = useQueryState<string[]>(statusQueryKey, {
    parse: (value: string) => value.split(","), // Adjust parsing as needed
  });

  useEffect(() => {
    // Only update status if the activeStatusFilters is different from the current status
    if (JSON.stringify(activeStatusFilters) !== JSON.stringify(status)) {
      setStatus(activeStatusFilters);
    }
  }, [activeStatusFilters, status]);

  const [filterOpen, setFilterOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  // export menu items
  const exportItems = [
    {
      id: 1,
      title: "CSV",
      value: "csv",
      onClick: () => {
        // setFileType("csv");
        onExport("csv");
      },
    },
    {
      id: 2,
      title: "XLSX",
      value: "xlsx",
      onClick: () => {
        // setFileType("xlsx");
        onExport("xlsx");
      },
    },
    {
      id: 3,
      title: "XLS",
      value: "xls",
      onClick: () => {
        // setFileType("xlsx");
        onExport("xls");
      },
    },
    {
      id: 4,
      title: "PDF",
      value: "pf",
      onClick: () => {
        // setFileType("xlsx");
        onExport("pdf");
      },
    },
  ];

  return (
    <div
      className={`my-9 flex justify-between flex-col md:flex-row gap-y-2 ${
        activeStatusFilters.length > 0 ? "items-start" : "items-center"
      }`}
    >
      <h2 className="font-semibold text-xl text-primary-text">{title}</h2>
      {fileActionButton}
      {actionButton
        ? actionButtonTitle && (
            <Button className="bg-primary rounded-[15px] px-6">
              {actionButtonTitle} {actionButtonIcon}
            </Button>
          )
        : showFilter && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-3 items-center">
                {onSearch && (
                  <form className="relative flex-1 min-w-[240px]">
                    <Input
                      placeholder="Search"
                      // value={searchValue}
                      onChange={onSearch}
                      className="pl-4 pr-10 py-2 h-11 border-border-two bg-background rounded-[15px]"
                    />
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="absolute right-0 top-1 h-11 w-11 hover:bg-transaparent"
                    >
                      <Search className="h-4 w-4 text-muted-foreground" />
                      <span className="sr-only">Search</span>
                    </Button>
                  </form>
                )}
                {showRangePicker && (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="h-11 border-border-two bg-background rounded-[15px] px-4"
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
                        defaultMonth={date.from}
                        selected={date}
                        onSelect={handleDateSelect}
                        numberOfMonths={2}
                        disable={disableDate}
                      />

                      <Button
                        className="bg-primary rounded-[15px] m-4"
                        onClick={clearDate}
                      >
                        Clear Calendar
                      </Button>
                    </PopoverContent>
                  </Popover>
                )}

                {showFilterButton && (
                  <Popover open={filterOpen} onOpenChange={setFilterOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="h-11 border-border-two bg-background rounded-[15px] px-4 relative"
                      >
                        <span className="text-sm font-normal mr-2 text-primary-text">
                          Filters
                        </span>
                        <Filter className="h-4 w-4 text-muted-foreground" />
                        {activeFilterCount > 0 && (
                          <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center rounded-full">
                            {activeFilterCount}
                          </Badge>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-80 p-4 border-gray-200 rounded-[5px]"
                      align="start"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium">Filters</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={clearFilters}
                        >
                          Clear all
                          <X className="ml-1 h-3 w-3" />
                        </Button>
                      </div>

                      <div className="space-y-4">
                        {/* Status Filter */}
                        <div>
                          <h4 className="text-sm font-medium mb-2">Status</h4>
                          <div className="grid grid-cols-1 gap-2">
                            <StatusFilter
                              statusKeys={statusKey}
                              filters={filters.status}
                              handleStatusChange={handleStatusChange}
                            />

                            {/* <div className="flex items-center space-x-2">
                        <Checkbox
                          id="status-completed"
                          checked={filters.status?.completed}
                          onCheckedChange={(checked) =>
                            handleStatusChange("completed", checked as boolean)
                          }
                          className="rounded-sm"
                        />
                        <Label
                          htmlFor="status-completed"
                          className="text-sm font-normal"
                        >
                          Successful
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="status-pending"
                          checked={filters.status?.pending}
                          onCheckedChange={(checked) =>
                            handleStatusChange("pending", checked as boolean)
                          }
                        />
                        <Label
                          htmlFor="status-pending"
                          className="text-sm font-normal"
                        >
                          Pending
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="status-failed"
                          checked={filters.status?.failed}
                          onCheckedChange={(checked) =>
                            handleStatusChange("failed", checked as boolean)
                          }
                        />
                        <Label
                          htmlFor="status-failed"
                          className="text-sm font-normal"
                        >
                          Failed
                        </Label>
                      </div> */}
                          </div>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                )}

                {showExport && (
                  <Popover
                    open={exportOpen && !isExporting}
                    onOpenChange={setExportOpen}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="h-11 border-border-two bg-secondary-foreground rounded-[15px] px-4"
                        disabled={isExporting}
                      >
                        {isExporting ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin text-muted-foreground" />
                            <span className="text-sm font-normal text-primary-text">
                              Exporting...
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="text-sm font-normal mr-2 text-primary-text">
                              Export
                            </span>
                            <Upload className="h-4 w-4 text-muted-foreground" />
                          </>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-80 border-gray-200 rounded-[5px]"
                      align="start"
                    >
                      <div className="grid">
                        <h4 className="text-sm font-medium border-b border-gray-200 pb-2 mb-2">
                          Export Type
                        </h4>
                        {exportItems?.map((item: any) => (
                          <div
                            className={cn(
                              "flex py-2 gap-x-3 cursor-pointer hover:bg-secondary-foreground p-2 rounded-[10px]"
                            )}
                            onClick={() => item.onClick()}
                            key={item.id}
                          >
                            {item.icon && <Image src={item.icon} alt="" />}
                            <p className="text-sm"> {item.title}</p>
                          </div>
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>
                )}
              </div>

              {/* Active filter badges */}
              {activeStatusFilters.length > 0 && (
                <div className="flex items-center gap-2 justify-between ml-1 border border-border-two rounded-[15px] py-3 px-5">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    Filters
                    <Filter className="h-4 w-4" />
                  </div>

                  <div className="flex items-center gap-x-4">
                    {activeStatusFilters.map((status) => (
                      <div key={status} className="flex items-center">
                        <Badge
                          variant="default"
                          className={`rounded-full px-3 py-1 ${getStatusBadgeColor(
                            status
                          )}`}
                        >
                          {getStatusDisplayName(status)}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 ml-1 p-0 hover:bg-transparent"
                          onClick={() => removeStatusFilter(status)}
                        >
                          <MdCancel />
                          <span className="sr-only">
                            Remove {status} filter
                          </span>
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
    </div>
  );
}
