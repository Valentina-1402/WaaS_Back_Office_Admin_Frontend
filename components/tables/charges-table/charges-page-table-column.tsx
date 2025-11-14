"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import { formatNumber } from "@/utils/helpers";

export function getChargesPageColumns({
  moreDropdownMenu,
}: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "productName",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Charges Type</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("productName")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "amount",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Charge Amount(NGN)
        </p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-xs">
            {formatNumber(row.getValue("amount"))}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    // {
    //   accessorKey: "vat",
    //   header: ({ column }) => (
    //     <p className="text-primary-text text-sm font-semibold">VAT Fee</p>
    //   ),
    //   cell: ({ row }: any) => (
    //     <div className="flex items-center gap-x-2">
    //       <p className="text-primary-text text-xs">{row.getValue("vat")}</p>
    //     </div>
    //   ),
    //   enableSorting: false,
    //   enableHiding: false,
    // },
    {
      accessorKey: "transactionId",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Transaction ID
        </p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("transactionId")}
        </p>
      ),
    },
    {
      accessorKey: "transactionType",
      header: ({ column }) => (
        <div>
          <p className="text-primary-text text-sm font-semibold">
            Transaction Type
          </p>
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("transactionType")}
          </p>
        </div>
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

    // {
    //   accessorKey: "status",
    //   header: ({ column }) => (
    //     <p className="text-primary-text text-sm font-semibold">Status</p>
    //   ),
    //   cell: ({ row }: any) => (
    //     <p
    //       className={`p-0 text-sm text-primary-text px-2 py-1 rounded-[10px] text-center ${
    //         row.getValue("status").toLowerCase() === "active"
    //           ? "bg-status-bg-active text-status-text-active"
    //           : "bg-status-bg-inactive text-status-text-inactive"
    //       }`}
    //     >
    //       {row.getValue("status")}
    //     </p>
    //   ),
    // },

    // {
    //   id: "dropdown",
    //   size: 100,
    //   cell: ({ row }: any) => (
    //     <div className="pl-4">
    //       <DropdownComponent
    //         icon={<TfiMore size={18} className="cursor-pointer" />}
    //         dropdownItems={moreDropdownMenu}
    //         selectedItem={{
    //           id: row.getValue("organizationId"),
    //         }}
    //         id={row.getValue("organizationId")}
    //         contentClass="rounded-[10px] border-gray-200 p-[5px]"
    //         dropdownClass="focus:bg-[#EDEEF1] rounded-[15px] p-3 text-primary-text"
    //         headerTitle="Actions"
    //         triggerClass="p-0 shadow-none bg-transparent hover:bg-transparent border-none focus:border-none"
    //       />
    //     </div>
    //   ),
    //   enableSorting: false,
    //   enableHiding: false,
    // },
  ];
}
