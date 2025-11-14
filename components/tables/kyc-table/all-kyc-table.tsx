/* eslint-disable react-hooks/exhaustive-deps */
"use client";
"use memo";

import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
// import "../table.css";
import useHandleSelectionState from "@/hooks/use-handle-select-table-rows";
import { TableToolbar } from "../table-toolbar";
import { useEffect, useState } from "react";
import { CustomTab } from "@/components/tab/custom-tab";

export function AllKycTable({ tableData, columns }: any) {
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
    setEndDate,
    endDate,
    startDate,
    mapUserData,
    handleExport,
    setPage,
    onTabChange,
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
      <div className="flex justify-between lg:items-center flex-col lg:flex-row lg-mt-0 mt-4">
        <CustomTab
          tabs={[
            {
              id: 1,
              label: "All",
              value: TABS.all,
              // icon: <PiBuildingsDuotone size={18} />,
            },
            {
              id: 2,
              label: "Pending",
              value: TABS.pending,
              // icon: <PiUsersDuotone size={18} />,
            },
            {
              id: 3,
              label: "Rejected",
              value: TABS.rejected,
              // icon: <PiListMagnifyingGlassDuotone size={18} />,
            },
            {
              id: 4,
              label: "Approved",
              value: TABS.approved,
              // icon: <PiListMagnifyingGlassDuotone size={18} />,
            },
          ]}
          className={
            "w-full grid-cols-4 bg-transparent border-b rounded-none py-0"
          }
          itemClassName={
            "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold w-full px-2"
          }
          onTabChange={onTabChange}
          tab={tab}
        />
        <TableToolbar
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
        />
      </div>
    </DataTable>
  );
}
