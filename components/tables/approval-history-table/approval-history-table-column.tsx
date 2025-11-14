"use client";
import { ColumnDef } from "@tanstack/react-table";
import moment from "moment";

interface ApprovalHistoryItem {
  id: number;
  modificationRequest: string;
  dateSent: string;
  // API response fields
  message?: string;
  dateCreated?: string;
  status?: string;
}

export const getApprovalHistoryColumns =
  (): ColumnDef<ApprovalHistoryItem>[] => [
    {
      accessorKey: "id",
      header: "No.",
      cell: ({ row, table }) => {
        const rowIndex = table
          .getRowModel()
          .rows.findIndex((r) => r.id === row.id);
        return <div className="text-sm text-gray-900">{rowIndex + 1}</div>;
      },
    },
    {
      accessorKey: "modificationRequest",
      header: "Modification Request",
      cell: ({ row }) => {
        // Use message field from API if available, fallback to modificationRequest
        const message =
          row.original.message || row.getValue("modificationRequest");
        return <div className="text-sm text-gray-900">{message}</div>;
      },
    },
    {
      accessorKey: "dateSent",
      header: "Date Sent",
      cell: ({ row }) => {
        // Use createdAt field from API if available, fallback to dateSent
        const dateValue =
          moment(row.original.dateCreated).format("DD MMM. YYYY hh:mma") ||
          row.getValue("dateSent");
        return (
          <div className="text-sm text-gray-500 text-right">{dateValue}</div>
        );
      },
    },
  ];
