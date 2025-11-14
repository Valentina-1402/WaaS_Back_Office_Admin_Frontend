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
import { CustomTab } from "@/components/tab/custom-tab";
import { Dictionary } from "@/types/dictionary";

export function AllTransactionTable({ tableData, columns }: any) {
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
    mapUserData,
    setPage,
    onTabChange,
    itemsCount,
    tab,
    TABS,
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

  const statusKey = ["successful", "pending", "failed"];
  const initialFilters = {
    status: { successful: false, pending: false, failed: false },
  };

  return (
    <DataTable
      table={table}
      tableData={tableData}
      className="rounded-lg bg-card"
    >
      <div className="flex justify-between lg:items-center flex-col lg:flex-row lg-mt-0 mt-4">
        {/* <TasksTableToolbarActions table={table} /> */}
        <CustomTab
          tabs={[
            {
              id: 1,
              label: "All",
              value: TABS.all,
            },
            {
              id: 2,
              label: "Credits",
              value: TABS.inflow,
            },
            {
              id: 3,
              label: "Debits",
              value: TABS.outflow,
            },
          ]}
          className={"w-full grid-cols-3"}
          // itemClassName={
          //   "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold"
          // }
          onTabChange={onTabChange}
          tab={tab}
        />
        <TableToolbar
          onSearch={onSearch}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
          endDate={endDate}
          startDate={startDate}
          showExport={itemsCount > 0 ? true : false}
          setPage={setPage}
          onDateRangeChange={handleDateRangeChange}
          onExport={handleExport}
          statusKey={statusKey}
          initialFilters={initialFilters}
          onFilterChange={handleFilterChange}
          title={<div className="flex items-center gap-x-3"></div>}
          disableDate={{ after: new Date() }}
        />
      </div>
    </DataTable>
  );
}
