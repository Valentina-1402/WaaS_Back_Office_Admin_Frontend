"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";

export function getAllTransactionColumns({
  moreDropdownMenu,
}: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "organization",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Organization</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("organization")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "customerWallet",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Customer Wallet
        </p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-xs">
            {row.getValue("customerWallet")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "payerId",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Payer ID</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-xs">{row.getValue("payerId")}</p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "amount",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Amount</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("amount")}
        </p>
      ),
    },
    {
      accessorKey: "currency",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Currency</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("currency")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "method",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">Method</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("method")}
        </p>
      ),
    },
    {
      accessorKey: "date",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Date</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">{row.getValue("date")}</p>
      ),
    },
    {
      accessorKey: "primaryData",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Status</p>
      ),
      cell: ({ row }: any) => (
        <p
          className={`p-0 text-sm text-primary-text px-2 py-1 rounded-[10px] text-center ${
            row?.getValue("primaryData")?.status.toLowerCase() === "successful"
              ? "bg-[#EBF8EB] text-[#34B53A]"
              : "bg-[#EDEEF1]"
          }`}
        >
          {row?.getValue("primaryData")?.status}
        </p>
      ),
    },

    {
      id: "dropdown",
      size: 100,
      cell: ({ row }: any) => (
        <div className="pl-4">
          <DropdownComponent
            icon={<TfiMore size={18} className="cursor-pointer" />}
            dropdownItems={moreDropdownMenu}
            selectedItem={{
              id: row?.getValue("primaryData").id,
              status: row?.getValue("primaryData").status,
            }}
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
