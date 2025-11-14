"use client";
import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import useHandleSelectionState from "@/hooks/use-handle-select-table-rows";
import { TableToolbar } from "../table-toolbar";
import { useEffect, useState } from "react";
import { CustomTab } from "@/components/tab/custom-tab";

export function AllCardsTable({
  tableData,
  columns,
  singleOrganization = false,
}: any) {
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
    TABS,
    onTabChange,
    tab,
    setTab,
    pageCount,
    onSearch,
    setSelectedRows,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    onExport,
    setPage,
    mapUserData,
    label,
    isLoading,
    itemsCount,
    currentPage,
  } = tableData;

  const filterFields: any = [
    {
      id: "organization",
      label: "Organization",
      placeholder: "Filter organizations...",
    },
    {
      id: "status",
      label: "Status",
      options: [
        { label: "Active", value: "active" },
        { label: "Pending", value: "pending" },
        { label: "Sent", value: "sent" },
        { label: "Expired", value: "expired" },
      ],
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

  const statusKey = ["active", "pending", "sent", "expired"];
  const initialFilters = {
    status: {
      active: false,
      pending: false,
      sent: false,
      expired: false,
    },
  };

  return (
    <div className="space-y-4">
      <TableToolbar
        onSearch={onSearch}
        onDateRangeChange={handleDateRangeChange}
        onFilterChange={handleFilterChange}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
        endDate={endDate}
        startDate={startDate}
        statusKey={statusKey}
        initialFilters={initialFilters}
        onExport={onExport}
        showFilter={true}
        // showFilterButton={true}
        showExport={itemsCount > 0 ? true : false}
        actionButton={false}
        setPage={setPage}
        isExporting={tableData.isExporting}
        showFilterButton={false}
        title={
          singleOrganization ? (
            "All Cards"
          ) : (
            <div className="flex items-center gap-x-3">
              <CustomTab
                tabs={[
                  {
                    id: 1,
                    label: "All Organizations",
                    value: TABS.allOrganizations,
                  },
                  {
                    id: 2,
                    label: "Bulk Requests",
                    value: TABS.bulkRequests,
                  },
                  // {
                  //   id: 3,
                  //   label: "Blocked Cards",
                  //   value: TABS.blockedCards,
                  // },
                  // {
                  //   id: 4,
                  //   label: "Audit Logs",
                  //   value: TABS.auditLogs,
                  // },
                ]}
                onTabChange={onTabChange}
                tab={tab}
                onClick={(item: any) => setTab(item)}
                className="w-full grid-cols-2 bg-transparent border-b rounded-none py-0"
                itemClassName={
                  "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold shadow-none px-3"
                }
              />
            </div>
          )
        }
      />
      <DataTable
        table={table}
        tableData={{
          isLoading,
          pageCount,
          itemsCount: tableData.itemsCount,
          currentPage: tableData.currentPage,
        }}
        showPagination={true}
      />
    </div>
  );
}
