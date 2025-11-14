"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import { Badge } from "@/components/ui/badge";
import { PiWallet } from "react-icons/pi";

export function getCorporateWalletsColumns({
  moreDropdownMenu,
}: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "walletId",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Wallet ID</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm font-medium">
            {row.getValue("walletId")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "organisation",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Organisation</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <FaCircle size={16} className="text-gray-400" />
          <p className="text-primary-text text-sm font-medium">
            {row.getValue("organisation")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "walletName",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Wallet Name</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm">
            {row.getValue("walletName")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "walletTier",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Wallet Tier</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm">
            {row.getValue("walletTier")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "currency",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Currency</p>
      ),
      cell: ({ row }) => {
        const currency: any = row.getValue("currency");
        return (
          <div className="flex items-center gap-x-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <p className="text-primary-text text-sm">{currency} BALANCE</p>
          </div>
        );
      },
    },
    {
      accessorKey: "balance",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Balance</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm font-medium">
            {row.getValue("balance")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "dateCreated",
      header: ({ column }) => (
        <div className="flex items-center gap-x-1">
          <p className="text-primary-text text-sm font-semibold">
            Date created
          </p>
          <span className="text-gray-400 text-xs">ℹ</span>
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm">
            {row.getValue("dateCreated")}
          </p>
        </div>
      ),
    },
    {
      id: "dropdown",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Actions</p>
      ),
      size: 100,
      cell: ({ row }: any) => (
        <div className="pl-4">
          <DropdownComponent
            icon={<TfiMore size={18} className="cursor-pointer" />}
            dropdownItems={moreDropdownMenu}
            selectedItem={{
              id: row.getValue("id"),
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
