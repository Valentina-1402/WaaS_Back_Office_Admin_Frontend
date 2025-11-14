"use client";
"use memo";

import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import useHandleSelectionState from "@/hooks/use-handle-select-table-rows";
import { TableToolbar } from "../table-toolbar";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Download, Eye } from "lucide-react";
import { POSDevice } from "@/types";
import { CustomTab } from "@/components/tab/custom-tab";

interface AllPOSTableProps {
  tableData: {
    data: POSDevice[];
    setPage: (page: string) => void;
    setStartDate: (date: string | null) => void;
    setEndDate: (date: string | null) => void;
    endDate: string | null;
    startDate: string | null;
    pageCount: number;
    itemsCount: number;
    currentPage: number;
    pageSize: string;
    isLoading: boolean;
    setSelectedRows: (rows: any) => void;
    onExport: (item: any) => void;
    TABS: any;
    onTabChange: (tab: any) => void;
    tab: any;
    setTab: (tab: any) => void;
    sortColumn?: string;
    sortOrder?: string;
    searchValue?: string;
    onSearch?: (e: { target: { value: string } }) => void;
  };
  columns: any;
  onViewDevice: (device: POSDevice) => void;
}

export function AllPOSTable({
  tableData,
  columns,
  onViewDevice,
}: AllPOSTableProps) {
  const [rowSelection, setRowSelection] = useState({});
  const [dateRange, setDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: undefined,
    to: undefined,
  });
  const [activeFilters, setActiveFilters] = useState<any>({});

  const {
    data,
    TABS,
    onTabChange,
    tab,
    setTab,
    pageCount,
    setSelectedRows,
    onExport,
  } = tableData;

  const filterFields: any = [];

  const { table } = useDataTable({
    data,
    columns: columns.map((col: any) => {
      if (col.id === "actions") {
        return {
          ...col,
          cell: ({ row }: any) => {
            const device = row.original;
            return (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onViewDevice(device)}
                className="h-8 w-8 p-0"
              >
                <Eye className="h-4 w-4" />
              </Button>
            );
          },
        };
      }
      return col;
    }),
    pageCount,
    filterFields,
    onRowSelectionChange: setRowSelection,
    initialState: {
      columnPinning: { right: ["actions"] },
      pagination: {
        pageIndex: 0,
        pageSize: parseInt(tableData.pageSize || "25"),
      },
      sorting:
        tableData.sortColumn && tableData.sortOrder
          ? [
              {
                id: tableData.sortColumn as any,
                desc: tableData.sortOrder === "desc",
              },
            ]
          : undefined,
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

  const statusKey: string[] = [];
  const initialFilters: any = {};

  return (
    <DataTable
      table={table}
      tableData={tableData}
      className="rounded-lg bg-card"
      // tableType="single"
    >
      <div className="overflow-x-auto">
        <TableToolbar
          onDateRangeChange={handleDateRangeChange}
          onExport={onExport}
          onFilterChange={handleFilterChange}
          onSearch={tableData.onSearch}
          setStartDate={tableData.setStartDate}
          setEndDate={tableData.setEndDate}
          setPage={tableData.setPage}
          statusKey={statusKey}
          initialFilters={initialFilters}
          endDate={tableData.endDate || undefined}
          startDate={tableData.startDate || undefined}
          showFilter={true}
          showFilterButton={false}
          title={
            <div className="flex items-center gap-x-3">
              <CustomTab
                tabs={[
                  {
                    id: 1,
                    label: "Unassigned",
                    value: TABS.unassigned,
                  },
                  {
                    id: 2,
                    label: "Assigned",
                    value: TABS.assigned,
                  },
                  {
                    id: 3,
                    label: "Requests",
                    value: TABS.requests,
                  },
                ]}
                onTabChange={onTabChange}
                tab={tab}
                onClick={(item: any) => setTab(item)}
                className="w-full grid-cols-3 bg-transparent border-b rounded-none py-0"
                itemClassName={
                  "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold shadow-none"
                }
              />
            </div>
          }
        />
      </div>
    </DataTable>
  );
}
