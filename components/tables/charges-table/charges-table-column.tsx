"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";

export function getChargesColumns({ moreDropdownMenu }: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "chargeService",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Service</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("chargeService")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "amount",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Charge (NGN)</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-xs">{row.getValue("amount")}</p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "percentage",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Percentage</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-xs">
            {row.getValue("percentage")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "cap",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Cap</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-xs">{row.getValue("cap")}</p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "chargeType",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Charge Type</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("chargeType")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "dateCreated",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Date Created</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("dateCreated")}
        </p>
      ),
    },
    {
      accessorKey: "status",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Status</p>
      ),
      cell: ({ row }: any) => (
        <p
          className={`p-0 text-sm text-primary-text px-2 py-1 rounded-[10px] text-center ${
            row.getValue("status").toLowerCase() === "active"
              ? "bg-status-bg-active text-status-text-active"
              : "bg-status-bg-inactive text-status-text-inactive"
          }`}
        >
          {row.getValue("status")}
        </p>
      ),
    },
    {
      id: "dropdown",
      size: 100,
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold"></p>
      ),
      cell: ({ row }: any) => (
        <div className="pl-4">
          <DropdownComponent
            icon={<TfiMore size={18} className="cursor-pointer" />}
            dropdownItems={moreDropdownMenu}
            selectedItem={{
              id: row.getValue("id"),
              status: row.getValue("status"),
              chargeService: row.getValue("chargeService"),
              chargeType: row.getValue("chargeType"),
              amount: row.getValue("amount"),
              percentage: row.getValue("percentage"),
              cap: row.getValue("cap"),
            }}
            id={row.getValue("id")}
            contentClass="rounded-[10px] border-gray-200 p-[5px]"
            dropdownClass="focus:bg-[#EDEEF1] rounded-[15px] p-3 text-primary-text"
            headerTitle="Actions"
            triggerClass="p-0 shadow-none bg-transparent hover:bg-transparent border-none focus:border-none"
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ];
}
