"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import { TfiMore } from "react-icons/tfi";

export function getInflowsColumnsDefinition(): ColumnDef<any>[] {
  return [
    {
      accessorKey: "sessionId",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Session ID</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("sessionId")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "organizationId",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Organization ID
        </p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("organizationId")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "amount",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Amount</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("amount")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "originatorAccount",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Originator Account
        </p>
      ),
      cell: ({ row }) => (
        <div>
          <p>{row.original.originatorName}</p>
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("originatorAccount")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "beneficiaryAccount",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">
          Beneficiary Amount
        </p>
      ),
      cell: ({ row }: any) => (
        <div>
          <p>{row.original.beneficiaryName}</p>
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("beneficiaryAccount")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "date",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Date Created</p>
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
      accessorKey: "narration",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">Narration</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("narration")}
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
