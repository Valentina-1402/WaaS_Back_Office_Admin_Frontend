"use client";
import * as React from "react";
import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import { getApprovalHistoryColumns } from "./approval-history-table-column";

interface ApprovalHistoryItem {
  id: number;
  modificationRequest: string;
  dateSent: string;
}

interface ApprovalHistoryTableProps {
  approvalHistory: ApprovalHistoryItem[];
}

export function ApprovalHistoryTable({
  approvalHistory,
}: ApprovalHistoryTableProps) {
  const columns = React.useMemo(() => getApprovalHistoryColumns(), []);

  const { table } = useDataTable({
    data: approvalHistory,
    columns,
    pageCount: Math.ceil(approvalHistory.length / 10),
    initialState: {
      pagination: {
        pageSize: 10,
        pageIndex: 0,
      },
    },
  });

  return (
    <DataTable
      table={table}
      tableData={{
        data: approvalHistory,
        pageCount: Math.ceil(approvalHistory.length / 10),
        itemsCount: approvalHistory.length,
        currentPage: 1,
        table,
      }}
      noWrapCells
      className="rounded-lg bg-card"
      showPagination={approvalHistory.length > 10}
    />
  );
}
