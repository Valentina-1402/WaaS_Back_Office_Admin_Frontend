/* eslint-disable react-hooks/exhaustive-deps */
"use client";
"use memo";

import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
// import "../table.css";
import useHandleSelectionState from "@/hooks/use-handle-select-table-rows";
import WalletIcon from "@/app/assets/svgs/WalletIcon";
import { TableToolbar } from "../table-toolbar";
import { useEffect, useState } from "react";

export function AllTeamMemberTable({ tableData, columns }: any) {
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
    setSelectedRows,
    setStartDate,
    setStatus,
    setEndDate,
    endDate,
    startDate,
    setFilterOpen,
    handleExport,
    setPage,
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

  useEffect(() => {
    if (setSelectedRows) {
      setSelectedRows(selectedRows);
    }
  }, [selectedRows]);

  const handleDateRangeChange = (range: {
    from: Date | undefined;
    to: Date | undefined;
  }) => {
    setDateRange(range);
  };

  const handleFilterChange = (filters: any) => {
    setActiveFilters(filters);
  };

  const statusKey = ["active", "inactive"];
  const initialFilters = {
    status: { active: false, inactive: false },
  };

  return (
    <DataTable
      table={table}
      tableData={tableData}
      className="rounded-lg bg-card"
    >
      {/* <TasksTableToolbarActions table={table} /> */}
      {/* <TableToolbar
        onSearch={onSearch}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
        endDate={endDate}
        startDate={startDate}
        statusKey={statusKey}
        initialFilters={initialFilters}
        setPage={setPage}
        onDateRangeChange={handleDateRangeChange}
        onExport={handleExport}
        onFilterChange={handleFilterChange}
        title={
          <div className="flex items-center gap-x-3">
            <WalletIcon color="#725AC1" />
            <h3 className="font-semibold text-2xl text-primary-text leading-none mb-1">
              All Organizations
            </h3>
          </div>
        }
      /> */}
    </DataTable>
  );
}
