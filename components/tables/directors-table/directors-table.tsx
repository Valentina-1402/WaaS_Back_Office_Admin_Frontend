"use client";
import * as React from "react";
import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import { getDirectorsColumns, type Director } from "./directors-table-column";

interface DirectorsTableProps {
  directors: Director[];
  onEdit?: (director: Director) => void;
  onRemove?: (director: Director) => void;
  onViewDetails?: (director: Director) => void;
}

export function DirectorsTable({
  directors,
  onEdit,
  onRemove,
  onViewDetails,
}: DirectorsTableProps) {
  const columns = React.useMemo(
    () => getDirectorsColumns({ onEdit, onRemove, onViewDetails }),
    [onEdit, onRemove, onViewDetails]
  );

  const { table } = useDataTable({
    data: directors,
    columns,
    pageCount: Math.ceil(directors.length / 10),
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
        data: directors,
        pageCount: Math.ceil(directors.length / 10),
        itemsCount: directors.length,
        currentPage: 1,
        table,
      }}
      className="rounded-lg bg-card"
      showPagination={directors.length > 10}
    />
  );
}
