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
import { Button } from "@/components/ui/button";

export function AllChargesTable({ tableData, columns }: any) {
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

  const { data, pageCount, setSelectedRows, mapUserData, setOpenAction } =
    tableData;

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
        onDateRangeChange={handleDateRangeChange}
        onExport={handleExport}
        onFilterChange={handleFilterChange}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
        setPage={setPage}
        statusKey={statusKey}
        initialFilters={initialFilters}
        endDate={endDate}
        startDate={startDate}
        showFilter={false}
        title={
          <div className="flex items-center gap-x-3">
            <WalletIcon color="#725AC1" />
            <h3 className="font-semibold text-2xl text-primary-text leading-none mb-1">
              Charges
            </h3>
          </div>
        }
      /> */}
      <div className="flex justify-between items-center mb-5">
        <div className="flex items-center gap-x-3">
          <h3 className="font-semibold text-2xl text-primary-text leading-none mb-1">
            All Charges
          </h3>
        </div>
        <Button
          onClick={setOpenAction}
          className="bg-primary rounded-[15px] px-6"
        >
          Add Charge
        </Button>
      </div>
    </DataTable>
  );
}
