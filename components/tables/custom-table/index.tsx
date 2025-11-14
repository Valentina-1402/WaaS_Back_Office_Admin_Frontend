import * as React from "react";
import classNames from "classnames";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface CustomTableProps<TData> extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The data to display in the table
   */
  data: TData[];

  /**
   * Column definitions for the table
   */
  columns: {
    id?: string;
    accessorKey?: string;
    header?: any; // Accept any header format for compatibility
    cell?: any; // Accept any cell format for compatibility
  }[];

  /**
   * Whether to show pagination controls
   * @default false
   */
  showPagination?: boolean;

  /**
   * Message to display when table is empty
   * @default "No results found."
   */
  emptyMessage?: string;

  /**
   * Whether the table is in loading state
   * @default false
   */
  isLoading?: boolean;

  /**
   * Whether there was an error loading data
   * @default false
   */
  isError?: boolean;

  /**
   * Error message to display
   */
  errorMessage?: string;

  /**
   * Number of skeleton rows to show during loading
   * @default 5
   */
  skeletonRows?: number;

  /**
   * Custom loading component
   */
  loadingComponent?: React.ReactNode;

  /**
   * Custom error component
   */
  errorComponent?: React.ReactNode;

  /**
   * Custom empty state component
   */
  emptyComponent?: React.ReactNode;

  /**
   * Whether to disable row hover effects
   * @default false
   */
  disableHovers?: boolean;

  /**
   * Whether to make columns sticky
   * @default true
   */
  stickyColumns?: boolean;

  /**
   * Custom table wrapper className
   */
  tableClassName?: string;
}

export function CustomTable<TData>({
  data,
  columns,
  showPagination = false,
  emptyMessage = "No results found.",
  isLoading = false,
  isError = false,
  errorMessage = "An error occurred while loading data.",
  skeletonRows = 5,
  loadingComponent,
  errorComponent,
  emptyComponent,
  disableHovers = false,
  stickyColumns = true,
  tableClassName,
  className,
  ...props
}: CustomTableProps<TData>) {
  const [hoveredRowId, setHoveredRowId] = React.useState<
    number | string | null
  >(null);

  // Loading state
  if (isLoading) {
    if (loadingComponent) {
      return <div className={className}>{loadingComponent}</div>;
    }

    return (
      <div className={className}>
        <div className="w-full flex-col justify-start items-start gap-2.5">
          <div className="w-full">
            <div className="rounded-md overflow-hidden">
              <Table className={tableClassName}>
                <TableHeader>
                  <TableRow className="border-none first:rounded-md">
                    {columns.map((column, index) => {
                      const isFirstColumn = index === 0;
                      const isLastColumn = index === columns.length - 1;
                      return (
                        <TableHead
                          key={column.id || column.accessorKey || index}
                          className={cn(
                            "px-5 relative justify-start items-start border-0",
                            isFirstColumn &&
                              "rounded-tl-[15px] bg-secondary-foreground",
                            isLastColumn &&
                              "rounded-tr-[15px] bg-secondary-foreground w-[50px]",
                            !isLastColumn &&
                              !isFirstColumn &&
                              "bg-secondary-foreground"
                          )}
                        >
                          <div className="h-4 bg-gray-200 rounded animate-pulse" />
                        </TableHead>
                      );
                    })}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...Array(skeletonRows)].map((_, i) => (
                    <TableRow key={i} className="border-none">
                      {columns.map((column, colIndex) => {
                        const isFirstColumn = colIndex === 0;
                        const isLastColumn = colIndex === columns.length - 1;
                        return (
                          <TableCell
                            key={column.id || column.accessorKey || colIndex}
                            className={cn(
                              "px-5 py-4 border-0",
                              isFirstColumn && "rounded-bl-[15px]",
                              isLastColumn && "rounded-br-[15px] w-[50px]"
                            )}
                          >
                            <div className="h-4 bg-gray-200 rounded animate-pulse" />
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    if (errorComponent) {
      return <div className={className}>{errorComponent}</div>;
    }

    return (
      <div className={className}>
        <div className="text-center py-8 text-red-500">{errorMessage}</div>
      </div>
    );
  }

  // Empty state
  if (!data || data.length === 0) {
    if (emptyComponent) {
      return <div className={className}>{emptyComponent}</div>;
    }

    return (
      <div className={className}>
        <div className="text-center py-8 text-gray-500">{emptyMessage}</div>
      </div>
    );
  }

  return (
    <div className={className} {...props}>
      <div className="w-full flex-col justify-start items-start gap-2.5">
        <div className="w-full">
          <div className="rounded-md overflow-hidden">
            <Table className={cn("", tableClassName)}>
              <TableHeader>
                <TableRow className="border-none first:rounded-md">
                  {columns.map((column, index) => {
                    const isFirstColumn = index === 0;
                    const isLastColumn = index === columns.length - 1;
                    return (
                      <TableHead
                        key={column.id || column.accessorKey || index}
                        className={cn(
                          "px-5 relative justify-start items-start border-0",
                          isFirstColumn &&
                            "rounded-tl-[15px] bg-secondary-foreground",
                          isLastColumn &&
                            "rounded-tr-[15px] bg-secondary-foreground w-[50px]",
                          !isLastColumn &&
                            !isFirstColumn &&
                            "bg-secondary-foreground"
                        )}
                      >
                        {column.header
                          ? typeof column.header === "function"
                            ? column.header({})
                            : column.header
                          : ""}
                      </TableHead>
                    );
                  })}
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((row, rowIndex) => {
                  const rowId = (row as any).id || rowIndex;
                  return (
                    <TableRow
                      key={rowId}
                      className={cn(
                        "border-none cursor-pointer transition-colors",
                        !disableHovers && "hover:bg-gray-50",
                        hoveredRowId === rowId && "bg-gray-50"
                      )}
                      onMouseEnter={() => setHoveredRowId(rowId)}
                      onMouseLeave={() => setHoveredRowId(null)}
                    >
                      {columns.map((column, colIndex) => {
                        const isFirstColumn = colIndex === 0;
                        const isLastColumn = colIndex === columns.length - 1;
                        const accessorKey = column.accessorKey;
                        const value = accessorKey
                          ? (row as any)[accessorKey]
                          : null;

                        return (
                          <TableCell
                            key={column.id || column.accessorKey || colIndex}
                            className={cn(
                              "px-5 py-4 border-0",
                              isFirstColumn && "rounded-bl-[15px]",
                              isLastColumn && "rounded-br-[15px] w-[50px]"
                            )}
                          >
                            {column.cell
                              ? typeof column.cell === "function"
                                ? column.cell({
                                    row: {
                                      getValue: (key: string) =>
                                        (row as any)[key],
                                    },
                                  })
                                : column.cell
                              : value !== null && value !== undefined
                              ? String(value)
                              : "-"}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
