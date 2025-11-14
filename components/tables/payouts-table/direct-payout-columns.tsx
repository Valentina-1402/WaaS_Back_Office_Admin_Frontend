"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";

export function getDirectPayoutColumns({
  setDropdownItem,
  moreDropdownMenu,
  onPayoutRequest,
}: any = {}): ColumnDef<any>[] {
  return [
    {
      accessorKey: "no",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">No.</p>
      ),
      cell: ({ row }) => (
        <div>
          <p className="p-0 text-sm text-primary-text">{row.index + 1}</p>
        </div>
      ),
    },
    {
      accessorKey: "payoutAccount",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Payout Account</p>
      ),
      cell: ({ row }) => (
        <div>
          <p className="p-0 text-sm text-primary-text">
            {row.original.beneficiaryName}
          </p>
          <p className="p-0 text-xs text-gray-500">
            {row.original.beneficiaryAccount}
          </p>
          <p className="p-0 text-xs text-gray-500">
            {row.original.beneficiaryBank}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "transactionRef",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Transaction ref.</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">{row.original.payoutRef}</p>
      ),
    },
    {
      accessorKey: "currency",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Currency</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center">
          <img
            src="/ng_flag.svg"
            alt="Currency Flag"
            className="w-4 h-4 mr-2"
          />
          <span className="text-sm text-primary-text">NGN NAIRA</span>
        </div>
      ),
    },
    {
      accessorKey: "amount",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Amount</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">₦{row.original.amount}</p>
      ),
    },
    {
      accessorKey: "date",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Date</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">{row.original.date}</p>
      ),
    },
    {
      accessorKey: "status",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Status</p>
      ),
      cell: ({ row }) => {
        const status = String(row.original.status || "").toLowerCase();
        let statusClass = "px-2 py-1 rounded-[10px] text-xs";

        if (status === "successful") {
          statusClass += " bg-[#EBF8EB] text-[#34B53A]";
        } else if (status === "failed") {
          statusClass += " bg-[#FDECEC] text-[#EB5757]";
        } else if (status === "reversed") {
          statusClass += " bg-[#E5F0FF] text-[#2F80ED]";
        } else if (status === "pending") {
          statusClass += " bg-[#FFF5E6] text-[#F2994A]";
        } else {
          statusClass += " bg-[#EDEEF1] text-[#47536C]";
        }

        return (
          <span className={statusClass}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Actions</p>
      ),
      size: 100,
      cell: ({ row }: any) => (
        <div className="pl-4">
          <DropdownComponent
            icon={<TfiMore size={18} className="cursor-pointer" />}
            dropdownItems={moreDropdownMenu || [
              {
                id: 1,
                title: "Payout Request",
                value: "payout-request",
                onClick: (item: any) => {
                  // Trigger the payout request modal
                  if (onPayoutRequest) {
                    onPayoutRequest(item);
                  }
                },
              }
            ]}
            id={row.original?.id}
            onSelect={() =>
              setDropdownItem && setDropdownItem({
                id: row.original?.id,
                status: row.getValue("status"),
              })
            }
            selectedItem={{
              id: row.original?.id,
              status: row.getValue("status"),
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