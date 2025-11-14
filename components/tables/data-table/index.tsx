import * as React from "react";
import { flexRender, type Table as TanstackTable } from "@tanstack/react-table";

import classNames from "classnames";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DataTablePagination } from "./data-table-pagination";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { MdOutlineArrowForwardIos } from "react-icons/md";
import { DataTablePaginationClient } from "./data-table-pagination-client";
import cn from "classnames";
import { Dictionary } from "@/types/dictionary";

interface DataTableProps<TData> extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The table instance returned from useDataTable hook with pagination, sorting, filtering, etc.
   * @type TanstackTable<TData>
   */
  table: TanstackTable<TData>;
  tableData?: any;

  /**
   * The floating bar to render at the bottom of the table on row selection.
   * @default null
   * @type React.ReactNode | null
   * @example floatingBar={<TasksTableFloatingBar table={table} />}
   */
  floatingBar?: React.ReactNode | null;
  disableHovers?: boolean;
  showPagination?: boolean;
  toLink?: string;
  tableType?: string;
  stickyColumns?: boolean;
  emptyMessage?: string;
  /** If true, prevents wrapping inside header and body cells */
  noWrapCells?: boolean;
}

export function DataTable<TData>({
  table,
  floatingBar = null,
  children,
  tableData,
  className,
  tableType,
  disableHovers = false,
  showPagination = true,
  stickyColumns = true,
  toLink,
  emptyMessage = "No results.",
  noWrapCells = false,
  ...props
}: DataTableProps<TData>) {
  const [hoveredRowId, setHoveredRowId] = React.useState<
    number | string | null
  >(null);

  const rowModel = table?.getRowModel();
  const rows = rowModel?.rows ?? [];

  if (!table) return null;

  return (
    <div>
      {children}
      <div
        className={classNames(
          "w-full flex-col justify-start items-start gap-2.5",
          className
        )}
      >
        <div className="w-full">
          <div className="rounded-md overflow-hidden">
            <Table className="">
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow
                    key={headerGroup.id}
                    className="border-none first:rounded-md"
                  >
                    {headerGroup.headers.map((header, index) => {
                      const isFirstColumn = index === 0;
                      const isLastColumn =
                        index === headerGroup.headers.length - 1;
                      return (
                        <TableHead
                          key={header.id}
                          className={cn(
                            "px-5 relative justify-start items-start border-0",
                            noWrapCells && "whitespace-nowrap",
                            isFirstColumn &&
                              "rounded-tl-[15px] bg-secondary-foreground",
                            isLastColumn &&
                              "rounded-tr-[15px] bg-secondary-foreground w-[50px]",
                            !isLastColumn &&
                              !isFirstColumn &&
                              "bg-secondary-foreground"
                          )}
                        >
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      );
                    })}
                  </TableRow>
                ))}
              </TableHeader>

              <TableBody>
                {tableData?.isLoading ? (
                  Array(5)
                    .fill(0)
                    .map((_, rowIndex) => (
                      <TableRow
                        key={`skeleton-row-${rowIndex}`}
                        className="border-b border-gray-200 bg-white"
                      >
                        {Array(table.getAllColumns().length)
                          .fill(0)
                          .map((_, colIndex) => (
                            <TableCell
                              key={`skeleton-cell-${rowIndex}-${colIndex}`}
                              className={cn(
                                "px-5 py-4 text-sm",
                                noWrapCells && "whitespace-nowrap"
                              )}
                            >
                              <Skeleton
                                className={cn(
                                  "bg-gray-200 animate-pulse",
                                  colIndex === 0 ? "h-4 w-[70%]" : "h-4 w-[80%]"
                                )}
                              />
                            </TableCell>
                          ))}
                      </TableRow>
                    ))
                ) : rows.length ? (
                  rows.map((row, index) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                      className="border-b border-gray-200 bg-white"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          className={cn(
                            "px-5 py-4 text-sm relative",
                            noWrapCells && "whitespace-nowrap"
                          )}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={table.getAllColumns().length}
                      className="h-24 text-center"
                    >
                      {emptyMessage || "No results."}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          {showPagination && (
            <div className="py-3 px-5">
              {tableType === "single" ? (
                <DataTablePaginationClient
                  table={table}
                  pageCount={tableData.pageCount}
                  itemsCount={tableData.itemsCount}
                  currentPage={tableData.currentPage}
                />
              ) : (
                tableData.pageCount > 1 && (
                  <DataTablePagination
                    table={table}
                    // onChangePage={tableData?.onChangePage}
                    onPageChange={tableData?.onChangePage}
                    totalPages={tableData?.pageCount}
                    currentPage={tableData?.currentPage}
                    // totalPages={tableData?.itemsCount}
                    // onPageSizeChange={tableData?.onPageSizeChange}
                  />
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
