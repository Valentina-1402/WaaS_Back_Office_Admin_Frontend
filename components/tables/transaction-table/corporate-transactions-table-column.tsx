"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import { Badge } from "@/components/ui/badge";

export function getCorporateTransactionsColumns({
  moreDropdownMenu,
}: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "organization",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Organization</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <FaCircle size={16} className="text-gray-400" />
          <p className="text-primary-text text-sm font-medium">
            {row.getValue("organization")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "corporateWallet",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Corporate Wallet
        </p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm">
            {row.getValue("corporateWallet")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "sender",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Sender</p>
      ),
      cell: ({ row }) => {
        const sender: any = row.getValue("sender");
        return (
          <div className="flex flex-col gap-y-1">
            <p className="text-primary-text text-sm font-medium">
              {sender.name}
            </p>
            <p className="text-primary-text text-xs text-gray-600">
              {sender.accountNumber}
            </p>
            <p className="text-primary-text text-xs text-gray-600">
              {sender.bank}
            </p>
          </div>
        );
      },
    },
    {
      accessorKey: "beneficiary",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Beneficiary</p>
      ),
      cell: ({ row }) => {
        const beneficiary: any = row.getValue("beneficiary");
        return (
          <div className="flex flex-col gap-y-1">
            <p className="text-primary-text text-sm font-medium">
              {beneficiary.name}
            </p>
            <p className="text-primary-text text-xs text-gray-600">
              {beneficiary.accountNumber}
            </p>
            <p className="text-primary-text text-xs text-gray-600">
              {beneficiary.bank}
            </p>
          </div>
        );
      },
    },
    {
      accessorKey: "amount",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Amount</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm font-medium">
            {row.getValue("amount")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "currency",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Currency</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm">
            {row.getValue("currency")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Status</p>
      ),
      cell: ({ row }) => {
        const status: any = row.getValue("status");
        const getStatusStyles = (status: string) => {
          switch (status.toLowerCase()) {
            case "successful":
              return "bg-[#EBF8EB] text-[#34B53A]";
            case "failed":
              return "bg-[#FEE2E2] text-[#EF4444]";
            case "reversed":
              return "bg-[#E0F2FE] text-[#0288D1]";
            case "pending":
              return "bg-[#FFF7E5] text-[#FF9900]";
            default:
              return "bg-[#EDEEF1] text-[#47536C]";
          }
        };

        return (
          <div className="flex items-center gap-x-2">
            <Badge
              className={`px-2 py-1 text-xs font-medium rounded-[10px] ${getStatusStyles(
                status
              )}`}
            >
              {status}
            </Badge>
          </div>
        );
      },
    },
    {
      accessorKey: "date",
      header: ({ column }) => (
        <div className="flex items-center gap-x-1">
          <p className="text-primary-text text-sm font-semibold">Date</p>
          <span className="text-gray-400 text-xs">ℹ</span>
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm">{row.getValue("date")}</p>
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
