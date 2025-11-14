"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import { TfiMore } from "react-icons/tfi";
import { formatNumber } from "@/utils/helpers";

export function getDebitCardsColumnsDefinition(): ColumnDef<any>[] {
  return [
    {
      accessorKey: "stan",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">STAN</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("stan")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "rrn",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">RRN</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-xs text-primary-text">{row.getValue("rrn")}</p>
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
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-xs text-primary-text">
            {formatNumber(row.getValue("amount"))}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "accountNumber",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Account Number
        </p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-xs text-primary-text">
            {row.getValue("accountNumber")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "date",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold"> Credit at</p>
      ),
      cell: ({ row }) => (
        <div className="w-[6.25rem]">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("date")}
          </p>
          <p className="p-0 text-sm text-primary-text">{row.original.time}</p>
        </div>
      ),
    },
    {
      accessorKey: "transactionRef",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">TX Ref.</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("transactionRef")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "requestType",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Name/Request Type
        </p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.original.requestTypeName}/{row.getValue("requestType")}
          </p>
        </div>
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
            row.getValue("status")
              ? "bg-[#EBF8EB] text-[#34B53A]"
              : "bg-[#EDEEF1]"
          }`}
        >
          {row.getValue("status") ? "Success" : "Failed"}
        </p>
      ),
    },
    // {
    //   id: "dropdown",
    //   size: 100,
    //   cell: ({ row }: any) => {
    //     return (
    //       <div className="pl-4">
    //         <DropdownComponent
    //           icon={<TfiMore size={18} className="cursor-pointer" />}
    //           dropdownItems={moreDropdownMenu}
    //           selectedItem={{
    //             id: row?.original?.id,
    //             status: row?.original.status,
    //           }}
    //           contentClass="rounded-[10px] border-gray-200 p-[5px]"
    //           dropdownClass="focus:bg-[#EDEEF1] rounded-[15px] p-3 text-primary-text"
    //           headerTitle="Actions"
    //           triggerClass="p-0 shadow-none bg-transparent hover:bg-transparent border-none focus:border-none"
    //         />
    //       </div>
    //     );
    //   },
    //   enableSorting: false,
    //   enableHiding: false,
    // },
  ];
}
