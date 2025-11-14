/* eslint-disable react-hooks/exhaustive-deps */
"use client";
"use memo";

import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import useHandleSelectionState from "@/hooks/use-handle-select-table-rows";
import { TableToolbar } from "../table-toolbar";
import { useEffect, useState } from "react";
import { CustomTab } from "@/components/tab/custom-tab";

export function AllPayoutsTable({ tableData, columns }: any) {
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
    setEndDate,
    endDate,
    startDate,
    handleExport,
    setPage,
    onTabChange,
    itemsCount,
    tab,
    TABS,
  } = tableData;

  const filterFields: any = [
    {
      id: "beneficiary",
      label: "Beneficiary",
      placeholder: "Filter beneficiaries...",
    },
  ];

  const { table } = useDataTable({
    data,
    columns,
    pageCount,
    filterFields,
    onRowSelectionChange: setRowSelection,
    initialState: {
      columnPinning: { right: ["actions"] },
    },
    getRowId: (originalRow: { id: any }, index: any) =>
      `${originalRow.id}-${index}`,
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

  const statusKey = ["Pending", "Approved", "Rejected"];
  const initialFilters = {
    status: { Pending: false, Approved: false, Rejected: false },
  };
  console.log(tableData.currentPage);
  return (
    <DataTable
      table={table}
      tableData={tableData}
      className="rounded-lg bg-card"
    >
      <div className="flex justify-between lg:items-center flex-col lg:flex-row lg-mt-0 mt-4">
        {/* <CustomTab
          tabs={[
            { id: 1, label: "Beneficiaries", value: TABS.beneficiaries },
            {
              id: 2,
              label: "Direct Payout History",
              value: TABS.directPayoutHistory,
            },
            {
              id: 3,
              label: "Split Payout History",
              value: TABS.splitPayoutHistory,
            },
          ]}
          onTabChange={onTabChange}
          tab={tab}
          className="w-full grid-cols-3 bg-transparent border-b rounded-none py-0"
          itemClassName={
            "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold shadow-none px-3"
          }
        /> */}
        <div></div>
        <TableToolbar
          onSearch={onSearch}
          showDatePicker={false}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
          endDate={endDate}
          startDate={startDate}
          showExport={false}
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
