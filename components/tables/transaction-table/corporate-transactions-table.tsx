"use client";
import * as React from "react";
import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import { getCorporateTransactionsColumns } from "./corporate-transactions-table-column";

interface CorporateTransactionsTableProps {
  transactions: any[];
  onViewTransaction?: (transaction: any) => void;
}

export function CorporateTransactionsTable({
  transactions,
  onViewTransaction,
}: CorporateTransactionsTableProps) {
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View",
      value: "view",
      onClick: (item: { id: string }) => {
        onViewTransaction?.(item);
      },
    },
  ];

  const columns = React.useMemo(
    () => getCorporateTransactionsColumns({ moreDropdownMenu }),
    [moreDropdownMenu]
  );

  const { table } = useDataTable({
    data: transactions,
    columns,
    pageCount: Math.ceil(transactions.length / 10),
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
        data: transactions,
        pageCount: Math.ceil(transactions.length / 10),
        itemsCount: transactions.length,
        currentPage: 1,
        table,
      }}
      className="rounded-lg bg-card"
      showPagination={transactions.length > 10}
    />
  );
}
