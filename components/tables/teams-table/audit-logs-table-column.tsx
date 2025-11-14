"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";

export function getAuditLogsColumns(): ColumnDef<any>[] {
  return [
    {
      accessorKey: "no",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">No.</p>
      ),
      cell: ({ row }: any) => (
        <span className="text-sm text-primary-text">{row.index + 1}</span>
      ),
      enableSorting: false,
      enableHiding: false,
      size: 40,
    },
    {
      accessorKey: "userId",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">User ID</p>
      ),
      cell: ({ row }: any) => (
        <span className="text-sm text-primary-text">
          {row.getValue("userId")}
        </span>
      ),
    },
    {
      accessorKey: "createdBy",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Name</p>
      ),
      cell: ({ row }: any) => (
        <span className="text-sm text-primary-text">
          {row.getValue("createdBy")}
        </span>
      ),
    },
    {
      accessorKey: "action",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Action</p>
      ),
      cell: ({ row }: any) => (
        <span className="text-sm text-primary-text">
          {row.getValue("description")}
        </span>
      ),
    },
    {
      accessorKey: "name",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Affected User</p>
      ),
      cell: ({ row }: any) => (
        <span className="text-sm text-primary-text">
          {row.getValue("name")}
        </span>
      ),
    },
    {
      accessorKey: "description",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Details</p>
      ),
      cell: ({ row }: any) => (
        <span className="text-sm text-primary-text">
          {row.getValue("description")}
        </span>
      ),
    },
    {
      accessorKey: "dateCreated",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Date</p>
      ),
      cell: ({ row }: any) => (
        <span className="text-sm text-primary-text">
          {row.getValue("dateCreated")}
        </span>
      ),
    },
  ];
}
