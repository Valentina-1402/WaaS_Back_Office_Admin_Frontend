/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import useHandleSelectionState from "@/hooks/use-handle-select-table-rows";
import { useEffect, useState } from "react";
import { TableToolbar } from "../table-toolbar";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import moment from "moment";
import { FileTypeProps } from "@/types/dictionary";

export function AllAuditLogsTable({ tableData, columns }: any) {
  const [rowSelection, setRowSelection] = useState({});

  const {
    data,
    pageCount,
    isLoading,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    setPage,
    page,
    pageSize,
    search,
    handleExport,
  } = tableData;

  const { table } = useDataTable({
    data,
    columns,
    pageCount,
    onRowSelectionChange: setRowSelection,
    getRowId: (originalRow: { id: any }, index: any) =>
      `${originalRow.id || index}`,
  });

  const selectedRows = useHandleSelectionState(
    table.getState().rowSelection,
    table
  );

  useEffect(() => {
    if (tableData.setSelectedRows) {
      tableData.setSelectedRows(selectedRows);
    }
  }, [selectedRows]);

  return (
    <DataTable
      table={table}
      tableData={tableData}
      className="rounded-lg bg-card"
      emptyMessage="No audit logs available."
    >
      <TableToolbar
        setStartDate={setStartDate}
        setEndDate={setEndDate}
        endDate={endDate}
        startDate={startDate}
        disableDate={{ after: new Date() }}
        title={"Audit Logs"}
        showExport={true}
        showFilterButton={false}
        setPage={setPage}
        onExport={handleExport}
      />
    </DataTable>
  );
}
