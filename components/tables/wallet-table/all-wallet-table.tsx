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
import { PiWalletDuotone } from "react-icons/pi";

export function AllWalletTable({ tableData, columns }: any) {
  // Feature flags for showcasing some additional features. Feel free to remove them.
  const [rowSelection, setRowSelection] = useState({});
  const [globalFilter, setGlobalFilter] = useState("");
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
    setEndDate,
    endDate,
    startDate,
    handleExport,
    setPage,
    mapUserData,
    label,
  } = tableData;

  const filterFields: any = [
    {
      id: "title",
      label: "Title",
      placeholder: "Filter titles...",
    },
    {
      id: "user",
      label: "Users",
      options: mapUserData?.map((user: any) => ({
        label: user?.label,
        value: user?.value,
      })),
    },
  ];

  const { table } = useDataTable({
    data,
    columns,
    pageCount,
    filterFields,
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
    setSelectedRows(selectedRows);
  }, [selectedRows]);

  const handleSearch = (value: string) => {
    setGlobalFilter(value);
  };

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
      <TableToolbar
        onSearch={onSearch}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
        endDate={endDate}
        startDate={startDate}
        onDateRangeChange={handleDateRangeChange}
        onExport={handleExport}
        statusKey={statusKey}
        setPage={setPage}
        initialFilters={initialFilters}
        disableDate={{ after: new Date() }}
        onFilterChange={handleFilterChange}
        title={
          <div className="flex items-center gap-x-3">
            <PiWalletDuotone size={25} color="#725AC1" />
            <h3 className="font-semibold text-2xl text-primary-text leading-none mb-1">
              {label === "customer" ? "Customer" : "All"} Wallets
            </h3>{" "}
          </div>
        }
      />
    </DataTable>
  );
}
