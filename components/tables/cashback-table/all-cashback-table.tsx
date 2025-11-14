/* eslint-disable react-hooks/exhaustive-deps */
"use client";
"use memo";

import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import useHandleSelectionState from "@/hooks/use-handle-select-table-rows";
import { TableToolbar } from "../table-toolbar";
import { useEffect, useMemo, useState } from "react";
import { PiMoneyWavyDuotone } from "react-icons/pi";
import { CustomTab } from "@/components/tab/custom-tab";
import { useQueryState } from "nuqs";

export function AllCashbackTable({ tableData, columns }: any) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const [rowSelection, setRowSelection] = useState({});
  const [dateRange, setDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: new Date(2023, 10, 5),
    to: new Date(2023, 10, 11),
  });
  const [activeFilters, setActiveFilters] = useState<any>({});

  const {
    data,
    pageCount,
    onSearch,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    handleExport,
    setPage,
    itemsCount,
    cashbackType,
    setCashbackType,
    isExporting,
  } = tableData;

  const { table } = useDataTable({
    data,
    columns,
    pageCount,
    /* optional props */
    onRowSelectionChange: setRowSelection,
    initialState: {
      // sorting: [{ id: "createdAt", desc: true }],
      columnPinning: { right: ["actions"] },
    },
    // For remembering the previous row selection on page change
    getRowId: (originalRow: { id: any }, index: any) =>
      `${originalRow.id}-${index}`,
    /* */
  });

  const selectedRows = useHandleSelectionState(
    table.getState().rowSelection,
    table
  );

  const handleDateRangeChange = (range: {
    from: Date | undefined;
    to: Date | undefined;
  }) => {
    setDateRange(range);
  };

  const handleFilterChange = (filters: any) => {
    setActiveFilters(filters);
  };

  const txnStatusKey = ["Success", "Failed"];
  const configStatusKey = ["active", "inactive"];
  const statusKey =
    cashbackType === "transactions" ? txnStatusKey : configStatusKey;

  const [configStatusQuery] = useQueryState<string[]>("configStatus", {
    parse: (value: string) => value.split(","),
  });
  const [txnStatusQuery] = useQueryState<string[]>("txnStatus", {
    parse: (value: string) => value.split(","),
  });
  const initialFilters = useMemo(() => {
    const fromQuery = Array.isArray(
      cashbackType === "transactions" ? txnStatusQuery : configStatusQuery
    )
      ? cashbackType === "transactions"
        ? txnStatusQuery
        : configStatusQuery
      : [];
    const selected =
      fromQuery && fromQuery.length > 0
        ? fromQuery
        : cashbackType !== "transactions"
        ? ["active"]
        : [];
    return {
      status: Object.fromEntries(
        statusKey.map((k) => [k, selected?.includes(k) ?? false])
      ),
    } as any;
  }, [configStatusQuery, txnStatusQuery, statusKey, cashbackType]);

  return (
    <DataTable
      table={table}
      tableData={tableData}
      className="rounded-lg bg-card"
    >
      <TableToolbar
        onSearch={onSearch}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
        endDate={endDate}
        startDate={startDate}
        showExport={itemsCount > 0 ? true : false}
        isExporting={isExporting}
        statusKey={statusKey}
        initialFilters={initialFilters}
        setPage={setPage}
        onDateRangeChange={handleDateRangeChange}
        onExport={handleExport}
        onFilterChange={handleFilterChange}
        singleStatusSelect={true}
        statusQueryKey={
          cashbackType === "transactions" ? "txnStatus" : "configStatus"
        }
        title={
          cashbackType === "transactions"
            ? "Cashback Transactions"
            : "Cashback Configurations"
        }
      />
    </DataTable>
  );
}
