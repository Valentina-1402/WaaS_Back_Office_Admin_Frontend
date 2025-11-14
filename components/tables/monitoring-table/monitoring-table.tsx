"use client";

import React from "react";
import { DataTable } from "../data-table";
import { useDataTable } from "@/hooks/use-data-table";
import { usePathname } from "next/navigation";
import DatePicker from "@/components/shareables/date-picker";
import SearchInput from "@/components/shareables/search-input";
import { TableToolbar } from "../table-toolbar";

type MonitoringTableProps = {
  tableData: any;
  columns: any;
};

const MonitoringTable = ({ tableData, columns }: MonitoringTableProps) => {
  const pathname = usePathname();

  const { data, pageCount, totalCount, handleExport } = tableData;

  const { table } = useDataTable({
    data,
    columns,
    pageCount,
    initialState: {
      pagination: {
        pageSize: 100,
        pageIndex: 1,
      },
    },
  });

  const tableDescription = pathname.includes("inflow")
    ? "Inflow Transactions"
    : pathname.includes("payout")
    ? "Payout Transactions"
    : pathname.includes("debit-card")
    ? "Debit Card Transactions"
    : "";

  const todaysDate = new Date();

  // const handleDateSelection = (date: Date)=>{
  //   if(date){
  //   // ✅ Reset pagination on date change (optional)
  //   if (resetPagination) {
  //     params["Page"] = "1";
  //     params["PageSize"] = "100";
  //   }
  //   }
  // }

  return (
    <DataTable
      table={table}
      tableData={tableData}
      className="rounded-lg bg-card overflow-x-auto"
      showPagination
    >
      <div className="flex flex-wrap justify-between items-center mb-8">
        <h2 className="font-semibold text-xl text-primary-text">
          {tableDescription}
        </h2>

        <div className="flex items-center gap-3">
          <SearchInput
            placeholder="Search"
            className="w-[15.625rem] rounded-[0.9375rem] border-[#b1aa9f] font-medium h-11"
          />
          <DatePicker defaultDate={todaysDate} />

          <TableToolbar
            showExport={totalCount > 0 ? true : false}
            showFilterButton={false}
            showRangePicker={false}
            onExport={handleExport}
          />
        </div>
      </div>
    </DataTable>
  );
};

export default MonitoringTable;
