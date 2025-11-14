"use client";

import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import useHandleSelectionState from "@/hooks/use-handle-select-table-rows";
import { TableToolbar } from "../table-toolbar";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Eye,
  MoreHorizontal,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { CustomTab } from "@/components/tab/custom-tab";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import { FileTypeProps } from "@/types/dictionary";

interface POSRequest {
  id: string;
  no: number;
  organisation: {
    name: string;
    id: string;
  };
  contactName: string;
  contactEmail: string;
  contactNumber: string;
  dateRequested: string;
  status: "Assigned" | "Pending" | "Delivered";
}

interface POSRequestsTableProps {
  tableData: {
    data: POSRequest[];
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
    onSearchSubmit?: () => void;
  };
  onViewRequest: (request: POSRequest) => void;
}

export function POSRequestsTable({
  tableData,
  onViewRequest,
}: POSRequestsTableProps) {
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

  // Define columns for POS requests table
  const columns = [
    {
      id: "no",
      header: ({ column }: any) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-8 px-2 lg:px-3 hover:bg-transparent"
        >
          No.
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ArrowDown className="ml-2 h-4 w-4" />
          ) : (
            <ArrowUpDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      ),
      accessorKey: "no",
      cell: ({ row }: any) => (
        <span className="font-medium text-gray-900">{row.original.no}</span>
      ),
    },
    {
      id: "organisation",
      header: ({ column }: any) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-8 px-2 lg:px-3 hover:bg-transparent"
        >
          Organisation
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ArrowDown className="ml-2 h-4 w-4" />
          ) : (
            <ArrowUpDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      ),
      accessorKey: "organisation.name",
      cell: ({ row }: any) => (
        <div>
          <div className="font-medium text-gray-900">
            {row.original.organisation?.name}
          </div>
          <div className="text-sm text-gray-500">
            ID: {row.original.organisation?.id}
          </div>
        </div>
      ),
    },
    {
      id: "contactName",
      header: ({ column }: any) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-8 px-2 lg:px-3 hover:bg-transparent"
        >
          Contact's Name
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ArrowDown className="ml-2 h-4 w-4" />
          ) : (
            <ArrowUpDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      ),
      accessorKey: "contactName",
      cell: ({ row }: any) => (
        <span className="text-gray-900">{row.original.contactName}</span>
      ),
    },
    {
      id: "contactEmail",
      header: ({ column }: any) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-8 px-2 lg:px-3 hover:bg-transparent"
        >
          Contact's Email
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ArrowDown className="ml-2 h-4 w-4" />
          ) : (
            <ArrowUpDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      ),
      accessorKey: "contactEmail",
      cell: ({ row }: any) => (
        <span className="text-gray-900">{row.original.contactEmail}</span>
      ),
    },
    {
      id: "contactNumber",
      header: ({ column }: any) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-8 px-2 lg:px-3 hover:bg-transparent"
        >
          Contact's Number
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ArrowDown className="ml-2 h-4 w-4" />
          ) : (
            <ArrowUpDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      ),
      accessorKey: "contactNumber",
      cell: ({ row }: any) => (
        <span className="text-gray-900">{row.original.contactNumber}</span>
      ),
    },
    {
      id: "dateRequested",
      header: ({ column }: any) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-8 px-2 lg:px-3 hover:bg-transparent"
        >
          Date Requested
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ArrowDown className="ml-2 h-4 w-4" />
          ) : (
            <ArrowUpDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      ),
      accessorKey: "dateRequested",
      cell: ({ row }: any) => (
        <span className="text-gray-900">{row.original.dateRequested}</span>
      ),
    },
    {
      id: "status",
      header: ({ column }: any) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-8 px-2 lg:px-3 hover:bg-transparent"
        >
          Status
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ArrowDown className="ml-2 h-4 w-4" />
          ) : (
            <ArrowUpDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      ),
      accessorKey: "status",
      cell: ({ row }: any) => {
        const status = row.original.status;
        const getStatusColor = (status: string) => {
          switch (status) {
            case "Assigned":
              return "bg-green-100 text-green-800";
            case "Pending":
              return "bg-yellow-100 text-yellow-800";
            case "Delivered":
              return "bg-purple-100 text-purple-800";
            case "Approved":
              return "bg-green-100 text-green-800";
            default:
              return "bg-gray-100 text-gray-800";
          }
        };

        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
              status
            )}`}
          >
            {status}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "",
      accessorKey: "actions",
      cell: ({ row }: any) => (
        <DropdownComponent
          icon={<MoreHorizontal className="h-4 w-4" />}
          type="icon"
          dropdownItems={[
            {
              id: 1,
              title: "View Request",
              onClick: () => onViewRequest(row.original),
            },
          ]}
          contentClass="rounded-[10px] border-gray-200 p-[5px]"
          dropdownClass="focus:bg-[#EDEEF1] rounded-[15px] p-3 text-primary-text"
          headerTitle="Actions"
          triggerClass="p-0 shadow-none bg-transparent hover:bg-transparent border-none focus:border-none"
        />
      ),
    },
  ];

  const filterFields: any = [];

  const { table } = useDataTable({
    data,
    columns,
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
    >
      <div className="overflow-x-auto">
        <TableToolbar
          onDateRangeChange={handleDateRangeChange}
          onExport={onExport}
          onFilterChange={handleFilterChange}
          onSearch={tableData.onSearch}
          // searchValue={tableData.searchValue}
          setStartDate={tableData.setStartDate}
          setEndDate={tableData.setEndDate}
          setPage={tableData.setPage}
          statusKey={statusKey}
          initialFilters={initialFilters}
          endDate={tableData.endDate || undefined}
          startDate={tableData.startDate || undefined}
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
