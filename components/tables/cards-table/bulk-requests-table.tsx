import React from "react";
import { DataTable } from "@/components/tables/data-table";
import { getBulkRequestsTableColumns } from "./bulk-requests-table-columns";
import { BulkRequestData } from "@/types";

interface BulkRequestsTableProps {
  tableData: {
    data: BulkRequestData[];
    onSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleExport: () => void;
    TABS: any;
    onTabChange: (value: string) => void;
    tab: string;
    setTab: (value: string) => void;
    setStartDate: (date: string) => void;
    setEndDate: (date: string) => void;
    setPage: (page: string) => void;
    endDate: string;
    startDate: string;
    pageCount: number;
    itemsCount: number;
    currentPage: number;
    isLoading: boolean;
    searchValue: string;
    setSelectedRows: (rows: BulkRequestData[]) => void;
  };
}

export const BulkRequestsTable: React.FC<BulkRequestsTableProps> = ({
  tableData,
}) => {
  const columns = getBulkRequestsTableColumns();

  return (
    <div className="space-y-4">
      {/* <DataTable
        // columns={columns}
        // data={tableData.data}
        // onSearch={tableData.onSearch}
        // handleExport={tableData.handleExport}
        // TABS={tableData.TABS}
        // onTabChange={tableData.onTabChange}
        // tab={tableData.tab}
        // setTab={tableData.setTab}
        // setStartDate={tableData.setStartDate}
        // setEndDate={tableData.setEndDate}
        // setPage={tableData.setPage}
        // endDate={tableData.endDate}
        // startDate={tableData.startDate}
        // pageCount={tableData.pageCount}
        // itemsCount={tableData.itemsCount}
        // currentPage={tableData.currentPage}
        // isLoading={tableData.isLoading}
        // searchValue={tableData.searchValue}
        // setSelectedRows={tableData.setSelectedRows}
      /> */}
    </div>
  );
};
