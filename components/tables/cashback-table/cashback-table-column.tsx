"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import { formatNumber } from "@/utils/helpers";
import moment from "moment";

export function getCashbackConfigColumns({
  setDropdownItem,
  moreDropdownMenu,
}: any): ColumnDef<any>[] {
  return [
    {
      id: "no",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">No.</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">{row.index + 1}</p>
      ),
    },
    {
      accessorKey: "organization",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Organisation</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <FaCircle size={40} />
          <div className="flex flex-col">
            <p className="p-0 text-xs text-primary-text font-medium">
              {row.getValue("organization")}
            </p>
            <p className="p-0 text-[11px] text-muted-foreground">
              ID: {row.original?.organizationId ?? "N/A"}
            </p>
          </div>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Name</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">{row.getValue("name")}</p>
      ),
    },
    {
      accessorKey: "transactionType",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Transaction Types
        </p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("transactionType")}
        </p>
      ),
    },
    {
      accessorKey: "cashbackRate",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">Rate (%)</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("cashbackRate")}
        </p>
      ),
    },
    {
      accessorKey: "minAmount",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">Min. Amount</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {formatNumber(row.getValue("minAmount"))}
        </p>
      ),
    },
    {
      accessorKey: "maxAmount",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">Max. Amount</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {formatNumber(row.getValue("maxAmount"))}
        </p>
      ),
    },
    {
      accessorKey: "sourceWallet",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Source Wallet</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("sourceWallet")}
        </p>
      ),
    },
    {
      accessorKey: "dateCreated",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Date Created</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {moment(row.getValue("dateCreated")).format("DD MMM. YYYY hh:mma")}
        </p>
      ),
    },

    {
      id: "actions",
      size: 100,
      cell: ({ row }: any) => (
        <div className="pl-4">
          <DropdownComponent
            icon={<TfiMore size={18} className="cursor-pointer" />}
            triggerClass="hover:bg-transparent"
            contentClass="border-none rounded-[8px]"
            dropdownClass="rounded-[4px]"
            dropdownItems={moreDropdownMenu}
            id={row.original.id}
            onSelect={() =>
              setDropdownItem({
                id: row.original.id,
                status: row.original.status,
              })
            }
            selectedItem={{
              id: row.original.id,
              status: row.original.status,
            }}
          />
        </div>
      ),
    },
  ];
}

export function getCashbackTransactionColumns({
  setDropdownItem,
  moreDropdownMenu,
}: any): ColumnDef<any>[] {
  return [
    {
      id: "no",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">No.</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">{row.index + 1}</p>
      ),
    },
    {
      accessorKey: "organization",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Organisation</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <FaCircle size={40} />
          <div className="flex flex-col">
            <p className="p-0 text-xs text-primary-text font-medium">
              {row.getValue("organization")}
            </p>
            <p className="p-0 text-[11px] text-muted-foreground">
              ID: {row.original?.organizationId ?? "N/A"}
            </p>
          </div>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "name",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Name</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">{row.getValue("name")}</p>
      ),
    },
    {
      accessorKey: "transactionAmount",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Tx. Amount</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          &#8358;{formatNumber(row.getValue("transactionAmount"))}
        </p>
      ),
    },
    {
      accessorKey: "cashbackAmount",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">
          Cashback Amount
        </p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          &#8358;{formatNumber(row.getValue("cashbackAmount"))}
        </p>
      ),
    },
    {
      accessorKey: "accountRewarded",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">
          Account Rewarded
        </p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("accountRewarded")}
        </p>
      ),
    },
    {
      accessorKey: "dateProcessed",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Date Rewarded</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {moment(row.getValue("dateProcessed")).format("DD MMM. YYYY hh:mma")}
        </p>
      ),
    },
  ];
}
