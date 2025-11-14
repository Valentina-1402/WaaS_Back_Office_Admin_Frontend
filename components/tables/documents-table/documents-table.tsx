"use client";
import * as React from "react";
import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import { getDocumentsColumns } from "./documents-table-column";

interface DocumentItem {
  id: string;
  documentName: string;
  documentUrl: string;
  dateSubmitted: string;
  status: "verified" | "unverified";
}

interface DocumentsTableProps {
  documents: DocumentItem[];
}

export function DocumentsTable({ documents }: DocumentsTableProps) {
  const columns = React.useMemo(() => getDocumentsColumns(), []);

  const { table } = useDataTable({
    data: documents,
    columns,
    pageCount: Math.ceil(documents.length / 10),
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
        data: documents,
        pageCount: Math.ceil(documents.length / 10),
        itemsCount: documents.length,
        currentPage: 1,
        table,
      }}
      className="rounded-lg bg-card"
      showPagination={documents.length > 10}
    />
  );
}
