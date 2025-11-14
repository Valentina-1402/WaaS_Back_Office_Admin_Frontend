import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from "@radix-ui/react-icons";
import { type Table } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React from "react";

interface DataTablePaginationProps<TData> {
  table: Table<TData>;
  pageSizeOptions?: number[];
  onChangePage?: (value: any) => any;
  pageCount?: number;
  itemsCount?: number;
  currentPage?: number;
}
export function DataTablePaginationClient<TData>({
  table,
  onChangePage,
  pageSizeOptions = [10, 20, 50, 100],
  pageCount,
  currentPage,
  itemsCount,
}: DataTablePaginationProps<TData>) {
  return (
    <div className="flex w-full flex-col items-center justify-between gap-4 overflow-auto px-2 py-1 sm:flex-row sm:gap-8">
      <div className="flex-1 whitespace-nowrap text-sm text-muted-foreground">
        {/* {table.getFilteredSelectedRowModel().rows.length} of{" "} */}
        {/* {table.getFilteredRowModel().rows.length} row(s) selected. */}
        {((currentPage || 1) - 1) * table.getState().pagination.pageSize +
          1} -{" "}
        {((currentPage || 1) - 1) * table.getState().pagination.pageSize +
          table.getFilteredRowModel().rows.length}{" "}
        of {itemsCount || table.getFilteredRowModel().rows.length}
      </div>
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6 lg:gap-8">
        <div className="flex items-center space-x-2 mr-3 text-muted-foreground">
          <p className="whitespace-nowrap text-sm">Rows</p>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value));
            }}
          >
            <SelectTrigger className="h-8 w-full">
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top" className=" w-14 bg-white">
              {pageSizeOptions.map((pageSize) => (
                <SelectItem
                  key={pageSize}
                  value={`${pageSize}`}
                  className=" cursor-pointer"
                >
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex w-[100px] items-center justify-center text-sm text-muted-foreground">
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount()}
        </div>

        <div className="flex items-center space-x-2">
          <Button
            aria-label="Go to first page"
            variant={!table.getCanPreviousPage() ? "ghost" : "outline"}
            className={`hidden w-8 p-0 lg:flex ${
              !table.getCanPreviousPage() ? "bg-[var(--background)]" : ""
            }`}
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
          >
            <DoubleArrowLeftIcon
              className="size-4"
              color={
                !table.getCanPreviousPage()
                  ? "hsl(var(--muted-foreground))"
                  : "var(--primary-color)"
              }
            />
          </Button>
          <Button
            aria-label="Go to previous page"
            variant={!table.getCanPreviousPage() ? "ghost" : "outline"}
            className={`w-8 p-0 lg:flex ${
              !table.getCanPreviousPage() ? "bg-[var(--background)]" : ""
            }`}
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeftIcon
              className="size-4"
              color={
                !table.getCanPreviousPage()
                  ? "hsl(var(--muted-foreground))"
                  : "var(--primary-color)"
              }
            />
          </Button>
          <Button
            aria-label="Go to next page"
            variant={!table.getCanNextPage() ? "ghost" : "outline"}
            className={`w-8 p-0 lg:flex ${
              !table.getCanNextPage() ? "bg-[var(--background)]" : ""
            }`}
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRightIcon
              className="size-4"
              color={
                !table.getCanNextPage()
                  ? "hsl(var(--muted-foreground))"
                  : "var(--primary-color)"
              }
            />
          </Button>
          <Button
            aria-label="Go to last page"
            variant={!table.getCanNextPage() ? "ghost" : "outline"}
            className={`hidden w-8 p-0 lg:flex ${
              !table.getCanNextPage() ? "bg-[var(--background)]" : ""
            }`}
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
          >
            <DoubleArrowRightIcon
              className="size-4"
              color={
                !table.getCanNextPage()
                  ? "hsl(var(--muted-foreground))"
                  : "var(--primary-color)"
              }
            />
          </Button>
        </div>
      </div>
    </div>
  );
}
