"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import { formatNumber } from "@/utils/helpers";

export function getWalletColumns({ moreDropdownMenu }: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "primaryData",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Account Number
        </p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("primaryData")?.accountNumber}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "customerName",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Customer/organisation
        </p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-xs">
            {row.getValue("customerName")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "walletName",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Wallet name</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("walletName")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "walletTier",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Wallet tier</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("walletTier")}
        </p>
      ),
    },
    {
      accessorKey: "currency",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">Currency</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("currency")}
        </p>
      ),
    },
    {
      accessorKey: "balance",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Balance</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          &#8358;{formatNumber(row.getValue("balance"))}
        </p>
      ),
    },
    {
      accessorKey: "isRestricted",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Status</p>
      ),
      cell: ({ row }: any) => (
        <p
          className={`${
            row.getValue("isRestricted")
              ? "text-status-text-inactive bg-status-bg-inactive"
              : "text-status-text-active bg-status-bg-active"
          } p-0 text-sm text-primary-text px-2 py-1 rounded-[10px] text-center`}
        >
          {row.getValue("isRestricted") ? "Restricted" : "Not Restricted"}
        </p>
      ),
    },
    {
      accessorKey: "date",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Date</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">{row.getValue("date")}</p>
      ),
    },
    {
      id: "dropdown",
      size: 100,
      cell: ({ row }: any) =>
        moreDropdownMenu && (
          <div className="pl-4">
            <DropdownComponent
              icon={<TfiMore size={18} className="cursor-pointer" />}
              dropdownItems={moreDropdownMenu}
              id={row.getValue("primaryData")}
              selectedItem={{
                id: row.getValue("primaryData")?.id,
                isRestricted: row.getValue("isRestricted"),
                walletName: row.getValue("walletName"),
              }}
              contentClass="rounded-[10px] border-gray-200 p-[5px] w-[200px]"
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
