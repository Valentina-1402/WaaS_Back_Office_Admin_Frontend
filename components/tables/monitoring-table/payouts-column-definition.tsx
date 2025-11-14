"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import { TfiMore } from "react-icons/tfi";
import { formatNumber } from "@/utils/helpers";

export function getPayoutsColumnsDefinition({
  moreDropdownMenu,
}: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "sessionId",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Session Id</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-xs text-primary-text">
            {row.getValue("sessionId")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "organisationId",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Organisation Id
        </p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-xs text-primary-text">
            {row.getValue("organisationId")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "debitAccount",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Debit Account</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex flex-col">
          <p className="p-0 text-xs text-primary-text capitalize">
            {row.original.debitAccountName}
          </p>
          <p className="p-0 text-xs text-primary-text">
            {row.getValue("debitAccount")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "beneficiaryAccount",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">
          Beneficiary Account
        </p>
      ),
      cell: ({ row }: any) => (
        <div className="flex flex-col">
          <p className="p-0 text-xs text-primary-text capitalize">
            {row.original.beneficiaryAccountName}
          </p>
          <p className="p-0 text-xs text-primary-text">
            {row.getValue("beneficiaryAccount")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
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
      accessorKey: "amount",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Amount</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {formatNumber(row.getValue("amount"))}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "responseCode",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Response</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("responseCode")}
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
            row.getValue("status").toLowerCase() === "success"
              ? "bg-[#EBF8EB] text-[#34B53A]"
              : "bg-[#EDEEF1]"
          }`}
        >
          {row.getValue("status")}
        </p>
      ),
    },
    {
      accessorKey: "paymentRef",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Payment Reference
        </p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("paymentRef")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "transactionRef",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Transaction Reference
        </p>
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
      accessorKey: "providerSessionId",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Provider Session Id
        </p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("providerSessionId")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "providerResponseDetails",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Provider Session Details
        </p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("providerResponseDetails")}
          </p>
        </div>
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
